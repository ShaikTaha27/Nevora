from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from ai.api.dependencies import (
    get_llm_service,
    get_tool_service,
    get_guardrails_service,
    get_agent_service,
    get_ingestion_service,
    get_evaluation_service,
)
from ai.providers.base import ChatMessage, GenerationConfig
from ai.service.llm_service import LLMService
from ai.service.tool_service import ToolService
from ai.service.guardrails_service import GuardrailsService
from ai.service.agent_service import AgentService
from ai.service.ingestion_service import IngestionService
from ai.service.evaluation_service import EvaluationService
from ai.schemas.workflow import WorkflowAnalysis


router = APIRouter(prefix="/llm", tags=["LLM"])


class GenerateRequest(BaseModel):
    messages: list[ChatMessage]
    config: GenerationConfig = Field(default_factory=GenerationConfig)


class ToolGenerateRequest(BaseModel):
    messages: list[ChatMessage]
    user_id: str
    config: GenerationConfig = Field(default_factory=GenerationConfig)


class AgentRunRequest(BaseModel):
    messages: list[ChatMessage]
    user_id: str
    instructions: str = "You are a helpful AI agent."


class IngestionRequest(BaseModel):
    text: str
    metadata: dict = Field(default_factory=dict)


class EvaluationRequest(BaseModel):
    question: str
    answer: str
    expected_answer: str


@router.post("/generate")
async def generate(
    request: GenerateRequest,
    service: LLMService = Depends(get_llm_service),
):
    try:
        return await service.generate(request.messages, request.config)
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))


@router.post("/generate/structured")
async def generate_structured(
    request: GenerateRequest,
    service: LLMService = Depends(get_llm_service),
):
    try:
        return await service.generate_structured(
            messages=request.messages,
            response_schema=WorkflowAnalysis,
            config=request.config,
        )
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))


@router.post("/generate/stream")
async def generate_stream(
    request: GenerateRequest,
    service: LLMService = Depends(get_llm_service),
):
    async def stream():
        try:
            async for chunk in service.generate_stream(
                request.messages,
                request.config,
            ):
                yield f"data: {chunk}\n\n"
            yield "data: [DONE]\n\n"
        except Exception:
            yield "event: error\ndata: Stream generation failed\n\n"

    return StreamingResponse(stream(), media_type="text/event-stream")


@router.post("/generate/tools")
async def generate_with_tools(
    request: ToolGenerateRequest,
    service: LLMService = Depends(get_llm_service),
    tool_service: ToolService = Depends(get_tool_service),
    guardrails: GuardrailsService = Depends(get_guardrails_service),
):
    try:
        response, messages = await service.generate_with_tools(
            messages=request.messages,
            tool_service=tool_service,
            guardrails=guardrails,
            user_id=request.user_id,
            config=request.config,
        )
        return {
            "response": response,
            "messages": [
                message.model_dump(exclude_none=True)
                for message in messages
            ],
        }
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))


@router.post("/agents/run")
async def run_agent(
    request: AgentRunRequest,
    agent: AgentService = Depends(get_agent_service),
):
    try:
        return await agent.run(
            messages=request.messages,
            user_id=request.user_id,
            instructions=request.instructions,
        )
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))


@router.post("/ingestion")
async def ingest(
    request: IngestionRequest,
    service: IngestionService = Depends(get_ingestion_service),
):
    try:
        ids = await service.ingest(request.text, request.metadata)
        return {"stored_ids": ids}
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))


@router.post("/evaluate")
async def evaluate(
    request: EvaluationRequest,
    service: EvaluationService = Depends(get_evaluation_service),
):
    try:
        return await service.evaluate(
            question=request.question,
            answer=request.answer,
            expected_answer=request.expected_answer,
        )
    except Exception as error:
        raise HTTPException(status_code=502, detail=str(error))