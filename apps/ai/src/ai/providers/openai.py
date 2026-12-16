import json
from typing import TypeVar, AsyncIterator

from openai import AsyncOpenAI
from pydantic import BaseModel

from ai.config import settings
from ai.providers.base import (
    ChatMessage,
    GenerationConfig,
    LLMProvider,
    LLMResponse,
    ToolCall,
    ToolDefinition,
)

T = TypeVar("T", bound=BaseModel)


class OpenAIProvider(LLMProvider):

    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=settings.openai_api_key.get_secret_value()
        )

    @staticmethod
    def _serialize_messages(messages: list[ChatMessage]) -> list[dict]:
        return [
            message.model_dump(exclude_none=True)
            for message in messages
        ]

    async def generate(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig,
    ) -> LLMResponse:

        response = await self.client.chat.completions.create(
            model=settings.openai_model,
            messages=self._serialize_messages(messages),
            temperature=config.temperature,
            max_tokens=config.max_tokens,
        )

        choice = response.choices[0]

        return LLMResponse(
            content=choice.message.content or "",
            model=response.model,
            provider="openai",
            input_tokens=response.usage.prompt_tokens if response.usage else 0,
            output_tokens=response.usage.completion_tokens if response.usage else 0,
        )

    async def generate_structured(
        self,
        messages: list[ChatMessage],
        response_schema: type[T],
        config: GenerationConfig,
    ) -> T:

        response = await self.client.chat.completions.parse(
            model=settings.openai_model,
            messages=self._serialize_messages(messages),
            response_format=response_schema,
            temperature=config.temperature,
            max_tokens=config.max_tokens,
        )

        parsed = response.choices[0].message.parsed

        if parsed is None:
            raise ValueError("The model did not return structured output.")

        return parsed

    async def generate_stream(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig,
    ) -> AsyncIterator[str]:

        stream = await self.client.chat.completions.create(
            model=settings.openai_model,
            messages=self._serialize_messages(messages),
            temperature=config.temperature,
            max_tokens=config.max_tokens,
            stream=True,
        )

        async for chunk in stream:
            if not chunk.choices:
                continue

            content = chunk.choices[0].delta.content

            if content:
                yield content

    async def generate_with_tools(
        self,
        messages: list[ChatMessage],
        tools: list[ToolDefinition],
        config: GenerationConfig,
    ) -> LLMResponse:

        response = await self.client.chat.completions.create(
            model=settings.openai_model,
            messages=self._serialize_messages(messages),
            tools=[
                {
                    "type": "function",
                    "function": tool.model_dump(),
                }
                for tool in tools
            ],
            tool_choice="auto",
            temperature=config.temperature,
            max_tokens=config.max_tokens,
        )

        message = response.choices[0].message

        tool_calls = []

        for call in message.tool_calls or []:
            arguments = json.loads(call.function.arguments)

            if not isinstance(arguments, dict):
                raise ValueError(
                    f"Tool '{call.function.name}' returned invalid arguments."
                )

            tool_calls.append(
                ToolCall(
                    id=call.id,
                    name=call.function.name,
                    arguments=arguments,
                )
            )

        return LLMResponse(
            content=message.content or "",
            model=response.model,
            provider="openai",
            input_tokens=response.usage.prompt_tokens if response.usage else 0,
            output_tokens=response.usage.completion_tokens if response.usage else 0,
            tool_calls=tool_calls,
        )