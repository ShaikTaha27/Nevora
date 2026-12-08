import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowNodesService } from './workflow-nodes.service';

describe('WorkflowNodesService', () => {
  let service: WorkflowNodesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkflowNodesService],
    }).compile();

    service = module.get<WorkflowNodesService>(WorkflowNodesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
