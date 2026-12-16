from ai.service.chunking_service import ChunkingService
from ai.service.embedding_service import EmbeddingService
from ai.service.vector_store import VectorStore


class IngestionService:
    def __init__(
        self,
        chunker: ChunkingService,
        embedder: EmbeddingService,
        vector_store: VectorStore,
    ):
        self.chunker = chunker
        self.embedder = embedder
        self.vector_store = vector_store

    async def ingest(
        self,
        text: str,
        metadata: dict | None = None,
    ) -> list[str]:
        chunks = self.chunker.chunk_text(text)
        stored_ids = []

        for index, chunk in enumerate(chunks):
            embedding = await self.embedder.embed(chunk)

            point_id = self.vector_store.store(
                text=chunk,
                embedding=embedding,
                metadata={
                    **(metadata or {}),
                    "chunk_index": index,
                },
            )

            stored_ids.append(point_id)

        return stored_ids