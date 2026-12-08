import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowEdgesController } from './workflow-edges.controller';
import { WorkflowEdgesService } from './workflow-edges.service';

describe('WorkflowEdgesController', () => {
  let controller: WorkflowEdgesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkflowEdgesController],
      providers: [WorkflowEdgesService],
    }).compile();

    controller = module.get<WorkflowEdgesController>(WorkflowEdgesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
