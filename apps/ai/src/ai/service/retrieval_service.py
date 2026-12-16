from ai.service.embedding_service import EmbeddingService
from ai.service.vector_store import VectorStore


class RetrievalService:
    def __init__(
        self,
        embedder: EmbeddingService,
        vector_store: VectorStore,
    ):
        self.embedder = embedder
        self.vector_store = vector_store

    async def retrieve(self, query: str, limit: int = 5) -> list[dict]:
        embedding = await self.embedder.embed(query)

        results = self.vector_store.search(
            embedding=embedding,
            limit=limit,
        )

        return [
            {
                "text": result.payload["text"],
                "metadata": result.payload.get("metadata", {}),
                "score": result.score,
            }
            for result in results
            if result.payload and "text" in result.payload
        ]