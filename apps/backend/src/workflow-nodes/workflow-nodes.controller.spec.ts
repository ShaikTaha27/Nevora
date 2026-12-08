import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowNodesController } from './workflow-nodes.controller';
import { WorkflowNodesService } from './workflow-nodes.service';

describe('WorkflowNodesController', () => {
  let controller: WorkflowNodesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkflowNodesController],
      providers: [WorkflowNodesService],
    }).compile();

    controller = module.get<WorkflowNodesController>(WorkflowNodesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
