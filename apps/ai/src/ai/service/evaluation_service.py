from pydantic import BaseModel, Field

from ai.providers.base import ChatMessage, GenerationConfig
from ai.service.llm_service import LLMService


class EvaluationResult(BaseModel):
    relevance: int = Field(ge=1, le=10)
    accuracy: int = Field(ge=1, le=10)
    completeness: int = Field(ge=1, le=10)
    feedback: str


class EvaluationService:
    def __init__(self, llm: LLMService):
        self.llm = llm

    async def evaluate(
        self,
        question: str,
        answer: str,
        expected_answer: str,
    ) -> EvaluationResult:

        messages = [
            ChatMessage(
                role="system",
                content=(
                    "You are an impartial AI evaluator. "
                    "Evaluate answers using these criteria:\n"
                    "1. Relevance: Does the answer address the question?\n"
                    "2. Accuracy: Are the claims factually correct "
                    "compared with the expected answer?\n"
                    "3. Completeness: Does it cover the important information?\n"
                    "Score each criterion from 1 to 10. "
                    "Do not reward verbosity. Explain weaknesses in feedback."
                ),
            ),
            ChatMessage(
                role="user",
                content=(
                    f"Question:\n{question}\n\n"
                    f"Expected answer:\n{expected_answer}\n\n"
                    f"AI answer:\n{answer}"
                ),
            ),
        ]

        return await self.llm.generate_structured(
            messages=messages,
            response_schema=EvaluationResult,
            config=GenerationConfig(),
        )