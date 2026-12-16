from pydantic import BaseModel, Field

class AIRequest(BaseModel):
    prompt: str = Field(min_length=1)
    temperature: float = Field(default=0.7, ge=0, le=2)
    max_tokens: int = Field(default=500, gt=0 , le=10000)

class AIResponse(BaseModel):
    result: str
    model: str
    status: str

