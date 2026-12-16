from openai import AsyncOpenAI

from ai.config import settings


class EmbeddingService:

    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=settings.openai_api_key.get_secret_value()
        )

    async def embed(self, text: str) -> list[float]:
        response = await self.client.embeddings.create(
            model="text-embedding-3-small",
            input=text,
        )

        return response.data[0].embedding