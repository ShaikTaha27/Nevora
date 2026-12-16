from pydantic import BaseModel, Field

class WorkflowAnalysis(BaseModel):
    summary: str = Field(description="Summary of the workflow")
    complexity: str = Field(description="Workflow complexity: low, medium, or hight")
    suggested_improvements: list[str] = Field(
        description = "Suggested workflow improvements"
    )