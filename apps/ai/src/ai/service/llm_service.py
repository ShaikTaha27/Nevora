import asyncio
import json
from typing import TypeVar, AsyncIterator, Callable, Awaitable, Any

from pydantic import BaseModel

from ai.providers.base import (
    ChatMessage,
    ChatToolCall,
    GenerationConfig,
    LLMProvider,
    LLMResponse,
)
from ai.service.tool_service import ToolService
from ai.service.guardrails_service import GuardrailsService
from ai.service.context_service import ContextService
from ai.service.token_service import TokenService
from ai.service.reliability_service import ReliabilityService
from ai.service.observability_service import ObservabilityService

T = TypeVar("T", bound=BaseModel)


class LLMService:
    def __init__(
        self,
        provider: LLMProvider,
        reliability: ReliabilityService | None = None,
        observability: ObservabilityService | None = None,
    ):
        self.provider = provider
        self.context = ContextService(TokenService())
        self.reliability = reliability or ReliabilityService()
        self.observability = observability or ObservabilityService()

    async def _execute(
        self,
        operation: str,
        callback: Callable[[], Awaitable[Any]],
        messages: list[ChatMessage],
    ) -> Any:
        request = self.observability.start_request()
        input_tokens = self.context.token_service.count_messages(messages)

        try:
            result = await self.reliability.execute(callback)

            model = getattr(result, "model", "unknown")
            input_usage = getattr(result, "input_tokens", input_tokens)
            output_usage = getattr(result, "output_tokens", 0)

            self.observability.record_success(
                operation=operation,
                request=request,
                model=model,
                input_tokens=input_usage,
                output_tokens=output_usage,
            )

            return result

        except Exception as error:
            self.observability.record_failure(
                operation=operation,
                request=request,
                error=error,
            )
            raise

    async def generate(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig | None = None,
    ) -> LLMResponse:
        fitted_messages = self.context.fit_messages(messages)

        return await self._execute(
            operation="generate",
            callback=lambda: self.provider.generate(
                messages=fitted_messages,
                config=config or GenerationConfig(),
            ),
            messages=fitted_messages,
        )

    async def generate_structured(
        self,
        messages: list[ChatMessage],
        response_schema: type[T],
        config: GenerationConfig | None = None,
    ) -> T:
        fitted_messages = self.context.fit_messages(messages)

        return await self._execute(
            operation="generate_structured",
            callback=lambda: self.provider.generate_structured(
                messages=fitted_messages,
                response_schema=response_schema,
                config=config or GenerationConfig(),
            ),
            messages=fitted_messages,
        )

    async def generate_stream(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig | None = None,
    ) -> AsyncIterator[str]:
        fitted_messages = self.context.fit_messages(messages)
        request = self.observability.start_request()
        input_tokens = self.context.token_service.count_messages(fitted_messages)

        try:
            async with self.reliability.semaphore:
                stream = self.provider.generate_stream(
                    messages=fitted_messages,
                    config=config or GenerationConfig(),
                )

                async for chunk in stream:
                    yield chunk

            self.observability.record_success(
                operation="generate_stream",
                request=request,
                model="unknown",
                input_tokens=input_tokens,
                output_tokens=0,
            )

        except asyncio.CancelledError:
            raise

        except Exception as error:
            self.observability.record_failure(
                operation="generate_stream",
                request=request,
                error=error,
            )
            raise

    async def generate_with_tools(
        self,
        messages: list[ChatMessage],
        tool_service: ToolService,
        guardrails: GuardrailsService,
        user_id: str,
        config: GenerationConfig | None = None,
        max_iterations: int = 5,
    ) -> tuple[LLMResponse, list[ChatMessage]]:

        config = config or GenerationConfig()
        conversation = list(messages)

        for _ in range(max_iterations):
            fitted_messages = self.context.fit_messages(conversation)

            response = await self._execute(
                operation="generate_with_tools",
                callback=lambda: self.provider.generate_with_tools(
                    messages=fitted_messages,
                    tools=tool_service.get_definitions(),
                    config=config,
                ),
                messages=fitted_messages,
            )

            if not response.tool_calls:
                conversation.append(
                    ChatMessage(role="assistant", content=response.content)
                )
                return response, conversation

            conversation.append(
                ChatMessage(
                    role="assistant",
                    content=response.content,
                    tool_calls=[
                        ChatToolCall(
                            id=call.id,
                            type="function",
                            function={
                                "name": call.name,
                                "arguments": json.dumps(call.arguments),
                            },
                        )
                        for call in response.tool_calls
                    ],
                )
            )

            for call in response.tool_calls:
                guardrails.validate_tool_call(call)

                result = await tool_service.execute(
                    name=call.name,
                    arguments=call.arguments,
                    user_id=user_id,
                )

                conversation.append(
                    ChatMessage(
                        role="tool",
                        tool_call_id=call.id,
                        content=json.dumps(result, default=str),
                    )
                )

        raise RuntimeError("Maximum tool-calling iterations exceeded.")