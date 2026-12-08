import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowEdgesService } from './workflow-edges.service';

describe('WorkflowEdgesService', () => {
  let service: WorkflowEdgesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkflowEdgesService],
    }).compile();

    service = module.get<WorkflowEdgesService>(WorkflowEdgesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
