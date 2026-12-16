from ai.providers.base import ToolCall


class GuardrailsService:
    def __init__(
        self,
        max_input_length: int = 20_000,
        allowed_tools: set[str] | None = None,
    ):
        self.max_input_length = max_input_length
        self.allowed_tools = allowed_tools or set()

    def validate_input(self, text: str) -> None:
        if not text or not text.strip():
            raise ValueError("Input cannot be empty.")

        if len(text) > self.max_input_length:
            raise ValueError("Input exceeds maximum allowed length.")

    def validate_tool_call(self, tool_call: ToolCall) -> None:
        if tool_call.name not in self.allowed_tools:
            raise PermissionError(
                f"Tool execution not permitted: {tool_call.name}"
            )