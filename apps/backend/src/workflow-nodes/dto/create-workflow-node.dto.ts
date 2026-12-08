import { IsString, IsNumber, IsObject } from "class-validator";

export class CreateWorkflowNodeDto {
  @IsString()
  workflowId!: string;

  @IsString()
  type!: string;

  @IsNumber()
  positionX!: number;

  @IsNumber()
  positionY!: number;

  @IsObject()
  data!: Record<string, any>;
}