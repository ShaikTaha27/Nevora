from ai.service.llm_service import LLMService
from ai.service.retrieval_service import RetrievalService
from ai.service.rag_context_service import RAGContextService
from ai.providers.base import GenerationConfig


class RAGService:
    def __init__(
        self,
        llm: LLMService,
        retrieval: RetrievalService,
        context_builder: RAGContextService,
    ):
        self.llm = llm
        self.retrieval = retrieval
        self.context_builder = context_builder

    async def answer(self, query: str) -> dict:
        chunks = await self.retrieval.retrieve(query)

        messages = self.context_builder.build_messages(
            query=query,
            retrieved_chunks=chunks,
        )

        response = await self.llm.generate(
            messages=messages,
            config=GenerationConfig(),
        )

        return {
            "answer": response.content,
            "sources": chunks,
        }