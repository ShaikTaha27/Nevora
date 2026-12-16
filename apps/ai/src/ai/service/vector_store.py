from uuid import uuid4

from qdrant_client import QdrantClient, models

class VectorStore:

    def __init__(
            self,
            collection_name: str = "nevora_knowledge",
            vector_size: int = 1536,
    ):
        self.client = QdrantClient(path="./qdrant_data")
        self.collection_name = collection_name

        if not self.client.collection_exists(collection_name):
            self.client.create_collection(
                collection_name = collection_name,
                vectors_config = models.VectorParams(
                    size = vector_size,
                    distance = models.Distance.COSINE,
                ),
            )

    def store(
            self,
            text: str,
            embedding: list[float],
            metadata: dict | None = None,
    ) -> str:

        point_id = str(uuid4())

        self.client.upsert(
            collection_name = self.collection_name,
            points = [
                models.PointStruct(
                    id = point_id,
                    vector=embedding,
                    payload={
                        "text": text,
                        "metadata": metadata or {}
                    },
                )
            ],
        )

        return point_id

    def search(
            self,
            embedding: list[float],
            limit: int = 5,
    ):

        results = self.client.query_points(
            collection_name = self.collection_name,
            query=embedding,
            limit=limit,
            with_payload=True,
        )

        return results.points