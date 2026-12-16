from abc import ABC, abstractmethod
from typing import Literal, TypeVar, AsyncIterator, Any

from pydantic import BaseModel, Field

T = TypeVar("T", bound=BaseModel)


class ChatToolCall(BaseModel):
    id: str
    type: Literal["function"] = "function"
    function: dict[str, Any]


class ChatMessage(BaseModel):
    role: Literal["system", "user", "assistant", "tool"]
    content: str | None = None
    tool_call_id: str | None = None
    tool_calls: list[ChatToolCall] | None = None


class GenerationConfig(BaseModel):
    temperature: float = 0.7
    max_tokens: int = 1000


class ToolDefinition(BaseModel):
    name: str
    description: str
    parameters: dict[str, Any]


class ToolCall(BaseModel):
    id: str
    name: str
    arguments: dict[str, Any]


class LLMResponse(BaseModel):
    content: str
    model: str
    provider: str
    input_tokens: int
    output_tokens: int
    tool_calls: list[ToolCall] = Field(default_factory=list)


class LLMProvider(ABC):

    @abstractmethod
    async def generate(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig,
    ) -> LLMResponse:
        pass

    @abstractmethod
    async def generate_structured(
        self,
        messages: list[ChatMessage],
        response_schema: type[T],
        config: GenerationConfig,
    ) -> T:
        pass

    @abstractmethod
    async def generate_stream(
        self,
        messages: list[ChatMessage],
        config: GenerationConfig,
    ) -> AsyncIterator[str]:
        pass

    @abstractmethod
    async def generate_with_tools(
        self,
        messages: list[ChatMessage],
        tools: list[ToolDefinition],
        config: GenerationConfig,
    ) -> LLMResponse:
        pass