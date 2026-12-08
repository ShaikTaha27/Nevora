import { api } from '@/lib/api';

export interface WorkflowSchedule {
  id: string;
  workflowId: string;
  cronExpression: string;
  timezone: string;
  active: boolean;
}

export function getSchedules(workflowId: string) {
  return api.get<WorkflowSchedule[]>(`/scheduling/${workflowId}`);
}

export function createSchedule(
  workflowId: string,
  cronExpression: string,
  timezone: string,
) {
  return api.post(`/scheduling/${workflowId}`, {
    cronExpression,
    timezone,
  });
}

export function updateSchedule(
  workflowId: string,
  scheduleId: string,
  cronExpression: string,
  timezone: string,
) {
  return api.patch(
    `/scheduling/${workflowId}/${scheduleId}`,
    { cronExpression, timezone },
  );
}

export function deleteSchedule(
  workflowId: string,
  scheduleId: string,
) {
  return api.delete(
    `/scheduling/${workflowId}/${scheduleId}`,
  );
}

export function toggleSchedule(
  workflowId: string,
  scheduleId: string,
  active: boolean,
) {
  return api.patch(
    `/scheduling/${workflowId}/${scheduleId}/active`,
    { active },
  );
}