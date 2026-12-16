import httpx

from ai.config import settings
from ai.providers.base import ToolDefinition
from ai.service.tool_service import ToolService


async def call_nestjs_tool(
    user_id: str,
    name: str,
    arguments: dict,
):
    backend_url = settings.nevora_backend_url.rstrip("/")

    api_key = (
        settings.nevora_internal_api_key.get_secret_value()
        if settings.nevora_internal_api_key
        else None
    )

    if not api_key:
        raise RuntimeError("NEVORA_INTERNAL_API_KEY is not configured")

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(
            f"{backend_url}/internal/ai-tools/execute",
            headers={"x-internal-api-key": api_key},
            json={
                "user_id": user_id,
                "name": name,
                "arguments": arguments,
            },
        )

        response.raise_for_status()
        return response.json()


def create_workflow_tool_service() -> ToolService:
    service = ToolService()

    tools = [
        ToolDefinition(
            name="list_workflows",
            description="List all workflows belonging to the user.",
            parameters={"type": "object", "properties": {}, "required": []},
        ),
        ToolDefinition(
            name="get_workflow",
            description="Get a workflow by its ID.",
            parameters={
                "type": "object",
                "properties": {
                    "workflowId": {"type": "string"}
                },
                "required": ["workflowId"],
            },
        ),
        ToolDefinition(
            name="create_workflow",
            description="Create a new workflow.",
            parameters={
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "description": {"type": "string"},
                },
                "required": ["name"],
            },
        ),
        ToolDefinition(
            name="update_workflow",
            description="Update an existing workflow.",
            parameters={
                "type": "object",
                "properties": {
                    "workflowId": {"type": "string"},
                    "name": {"type": "string"},
                    "description": {"type": "string"},
                },
                "required": ["workflowId"],
            },
        ),
        ToolDefinition(
            name="delete_workflow",
            description="Delete a workflow by its ID.",
            parameters={
                "type": "object",
                "properties": {
                    "workflowId": {"type": "string"}
                },
                "required": ["workflowId"],
            },
        ),
    ]

    for tool in tools:
        async def execute(user_id: str, _name=tool.name, **arguments):
            return await call_nestjs_tool(
                user_id=user_id,
                name=_name,
                arguments=arguments,
            )

        service.register(tool, execute)

    return service