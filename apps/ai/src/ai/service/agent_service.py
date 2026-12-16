from ai.providers.base import ChatMessage, GenerationConfig
from ai.service.llm_service import LLMService
from ai.service.tool_service import ToolService
from ai.service.guardrails_service import GuardrailsService
from ai.service.rag_service import RAGService


class AgentService:
    def __init__(
        self,
        llm: LLMService,
        tool_service: ToolService,
        guardrails: GuardrailsService,
        rag: RAGService,
    ):
        self.llm = llm
        self.tool_service = tool_service
        self.guardrails = guardrails
        self.rag = rag

    async def run(
        self,
        messages: list[ChatMessage],
        user_id: str,
        instructions: str = "You are a helpful AI agent.",
    ) -> dict:

        conversation = list(messages)

        if not any(message.role == "system" for message in conversation):
            conversation.insert(
                0,
                ChatMessage(role="system", content=instructions),
            )

        user_index = next(
            (
                index
                for index in range(len(conversation) - 1, -1, -1)
                if conversation[index].role == "user"
                and conversation[index].content
            ),
            None,
        )

        if user_index is not None:
            user_query = conversation[user_index].content

            chunks = await self.rag.retrieval.retrieve(user_query)

            if chunks:
                context = self.rag.context_builder.build_messages(
                    query=user_query,
                    retrieved_chunks=chunks,
                )

                conversation.insert(
                    1,
                    ChatMessage(
                        role="system",
                        content=context[0].content,
                    ),
                )

                conversation[user_index + 1] = ChatMessage(
                    role="user",
                    content=context[1].content,
                )

        initial_message_count = len(conversation)

        response, updated_conversation = await self.llm.generate_with_tools(
            messages=conversation,
            tool_service=self.tool_service,
            guardrails=self.guardrails,
            user_id=user_id,
            config=GenerationConfig(),
        )

        return {
            "response": response.content,
            "messages": [
                message.model_dump(exclude_none=True)
                for message in updated_conversation[initial_message_count:]
            ],
        }