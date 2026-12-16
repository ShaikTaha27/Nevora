import { Injectable } from '@nestjs/common';
import { WorkflowsService } from '../workflows/workflows.service';

@Injectable()
export class AgentToolsService {
  constructor(private readonly workflows: WorkflowsService) {}

  async execute(
    name: string,
    userId: string,
    args: Record<string, any>,
  ) {
    switch (name) {
      case 'list_workflows':
        return this.workflows.findAll(userId);

      case 'get_workflow':
        return this.workflows.ensureOwnership(args.workflowId, userId);

      case 'create_workflow':
        return this.workflows.create(
          userId,
          args.name,
          args.description,
        );

      case 'update_workflow':
        await this.workflows.ensureOwnership(args.workflowId, userId);

        return this.workflows.update(
          args.workflowId,
          userId,
          args.name,
          args.description,
        );

      case 'delete_workflow':
        await this.workflows.ensureOwnership(args.workflowId, userId);

        return this.workflows.delete(
          args.workflowId,
          userId,
        );

      default:
        throw new Error(`Unknown agent tool: ${name}`);
    }
  }
}