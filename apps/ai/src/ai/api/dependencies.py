from functools import lru_cache

from ai.providers.base import LLMProvider
from ai.providers.factory import get_provider

from ai.service.llm_service import LLMService
from ai.service.workflow_tools import create_workflow_tool_service
from ai.service.guardrails_service import GuardrailsService
from ai.service.agent_service import AgentService

from ai.service.embedding_service import EmbeddingService
from ai.service.vector_store import VectorStore
from ai.service.retrieval_service import RetrievalService
from ai.service.rag_context_service import RAGContextService
from ai.service.rag_service import RAGService
from ai.service.reliability_service import ReliabilityService
from ai.service.observability_service import ObservabilityService
from ai.service.ingestion_service import IngestionService
from ai.service.chunking_service import ChunkingService
from ai.service.evaluation_service import EvaluationService


WORKFLOW_TOOL_NAMES = {
    "list_workflows",
    "get_workflow",
    "create_workflow",
    "update_workflow",
    "delete_workflow",
}


@lru_cache
def get_llm_provider() -> LLMProvider:
    return get_provider()


@lru_cache
def get_reliability_service() -> ReliabilityService:
    return ReliabilityService()


@lru_cache
def get_observability_service() -> ObservabilityService:
    return ObservabilityService()


@lru_cache
def get_llm_service() -> LLMService:
    return LLMService(
        provider=get_llm_provider(),
        reliability=get_reliability_service(),
        observability=get_observability_service(),
    )


@lru_cache
def get_tool_service():
    return create_workflow_tool_service()


@lru_cache
def get_guardrails_service() -> GuardrailsService:
    return GuardrailsService(
        allowed_tools=WORKFLOW_TOOL_NAMES,
    )


@lru_cache
def get_embedding_service() -> EmbeddingService:
    return EmbeddingService()


@lru_cache
def get_vector_store() -> VectorStore:
    return VectorStore()


@lru_cache
def get_chunking_service() -> ChunkingService:
    return ChunkingService()


@lru_cache
def get_ingestion_service() -> IngestionService:
    return IngestionService(
        chunker=get_chunking_service(),
        embedder=get_embedding_service(),
        vector_store=get_vector_store(),
    )


@lru_cache
def get_retrieval_service() -> RetrievalService:
    return RetrievalService(
        embedder=get_embedding_service(),
        vector_store=get_vector_store(),
    )


@lru_cache
def get_rag_context_service() -> RAGContextService:
    return RAGContextService()


@lru_cache
def get_rag_service() -> RAGService:
    return RAGService(
        llm=get_llm_service(),
        retrieval=get_retrieval_service(),
        context_builder=get_rag_context_service(),
    )


@lru_cache
def get_agent_service() -> AgentService:
    return AgentService(
        llm=get_llm_service(),
        tool_service=get_tool_service(),
        guardrails=get_guardrails_service(),
        rag=get_rag_service(),
    )


@lru_cache
def get_evaluation_service() -> EvaluationService:
    return EvaluationService(llm=get_llm_service())