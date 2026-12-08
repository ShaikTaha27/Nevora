import { PartialType } from '@nestjs/mapped-types';
import { CreateWorkflowEdgeDto } from './create-workflow-edge.dto';

export class UpdateWorkflowEdgeDto extends PartialType(CreateWorkflowEdgeDto) {}
