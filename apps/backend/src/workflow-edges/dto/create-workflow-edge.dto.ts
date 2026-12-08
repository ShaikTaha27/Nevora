import { IsString, IsOptional } from "class-validator";

export class CreateWorkflowEdgeDto {
  @IsString()
  workflowId!: string;

  @IsString()
  sourceNodeId!: string;

  @IsString()
  targetNodeId!: string;

  @IsOptional()
  @IsString()
  sourceHandle? : string;
}