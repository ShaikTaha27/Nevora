import { api } from "@/lib/api";
import { Execution } from "@/types/execution";

export function runWorkflow(
    workflowId: string,
    input?: unknown
){
    return api.post(`/execution/${workflowId}/run`, input??{})
}

export function getExecutions(
    workflowId: string
) {
    return api.get<Execution[]>(`/execution/${workflowId}`);
}

export function getExecution(
    workflowId: string,
    executionId: string
) {
    return api.get<Execution>(`/execution/${workflowId}/${executionId}`)
}

export interface QueueStats {
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
}

export function getQueueStats() {
  return api.get<QueueStats>('/execution/queue/stats');
}