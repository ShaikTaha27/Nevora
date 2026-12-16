from contextlib import asynccontextmanager

from fastapi import FastAPI

from ai.api.routes.llm import router as llm_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield


app = FastAPI(
    title="Nevora AI",
    description="AI backend for Nevora workflow automation and agent orchestration",
    version="0.2.0",
    lifespan=lifespan,
)

app.include_router(llm_router, prefix="/api/v1")


@app.get("/health", tags=["Health"])
async def health_check():
    return {
        "status": "healthy",
        "service": "nevora-ai",
        "version": app.version,
    }