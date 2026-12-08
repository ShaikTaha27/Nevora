import { ExecutionStatus } from "../types/execution-status";

export class ExecutionResultDto {
  executionId!: string;
  status!: ExecutionStatus;
  output?: Record<string, unknown>;
  error?: string;
  durationMs?: number;
}