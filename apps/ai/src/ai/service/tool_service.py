import inspect
from typing import Any, Callable
from pydantic import create_model

from ai.providers.base import ToolDefinition


class ToolService:
    def __init__(self):
        self.tools: dict[str, dict[str, Any]] = {}

    def register(self, definition: ToolDefinition, function: Callable):
        if definition.name in self.tools:
            raise ValueError(f"Tool already registered: {definition.name}")

        self.tools[definition.name] = {
            "definition": definition,
            "function": function,
        }

    def get_definitions(self) -> list[ToolDefinition]:
        return [
            tool["definition"]
            for tool in self.tools.values()
        ]

    async def execute(
        self,
        name: str,
        arguments: dict[str, Any],
        user_id: str,
    ) -> Any:
        tool = self.tools.get(name)

        if tool is None:
            raise ValueError(f"Unknown tool: {name}")

        definition = tool["definition"]
        function = tool["function"]

        properties = definition.parameters.get("properties", {})
        required = set(definition.parameters.get("required", []))

        fields = {
            key: (Any, ... if key in required else None)
            for key in properties
        }

        argument_model = create_model(
            f"{name}_Arguments",
            **fields,
        )

        validated = argument_model.model_validate(arguments)

        if inspect.iscoroutinefunction(function):
            return await function(
                user_id=user_id,
                **validated.model_dump(exclude_unset=True),
            )

        return function(
            user_id=user_id,
            **validated.model_dump(exclude_unset=True),
        )