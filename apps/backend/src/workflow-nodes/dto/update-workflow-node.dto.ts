
import { IsNumber } from 'class-validator';

export class UpdateWorkflowNodeDto {
  @IsNumber()
  positionX!: number;

  @IsNumber()
  positionY!: number;
}

