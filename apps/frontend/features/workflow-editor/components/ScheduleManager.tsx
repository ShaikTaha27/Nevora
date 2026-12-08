'use client';

import { useEffect, useState } from 'react';

import {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  toggleSchedule,
  WorkflowSchedule,
} from '@/features/execution/scheduling-api';

interface Props {
  workflowId: string;
}

export function ScheduleManager({ workflowId }: Props) {
  const [schedules, setSchedules] = useState<WorkflowSchedule[]>([]);
  const [cron, setCron] = useState('0 * * * *');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadSchedules() {
    try {
      const response = await getSchedules(workflowId);
      setSchedules(response.data);
    } catch (error) {
      console.error('FAILED TO LOAD SCHEDULES:', error);
    }
  }

  useEffect(() => {
    loadSchedules();
  }, [workflowId]);

  async function handleSave() {
    if (!cron.trim()) return;

    setLoading(true);

    try {
      if (editingId) {
        await updateSchedule(workflowId, editingId, cron, timezone);
      } else {
        await createSchedule(workflowId, cron, timezone);
      }

      setEditingId(null);
      setCron('0 * * * *');
      setTimezone('Asia/Kolkata');
      await loadSchedules();
    } catch (error) {
      console.error('SCHEDULE SAVE FAILED:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(scheduleId: string) {
    try {
      await deleteSchedule(workflowId, scheduleId);
      await loadSchedules();
    } catch (error) {
      console.error('SCHEDULE DELETE FAILED:', error);
    }
  }

  async function handleToggle(schedule: WorkflowSchedule) {
    try {
      await toggleSchedule(workflowId, schedule.id, !schedule.active);
      await loadSchedules();
    } catch (error) {
      console.error('SCHEDULE UPDATE FAILED:', error);
    }
  }

  function handleEdit(schedule: WorkflowSchedule) {
    setEditingId(schedule.id);
    setCron(schedule.cronExpression);
    setTimezone(schedule.timezone);
  }

  function cancelEditing() {
    setEditingId(null);
    setCron('0 * * * *');
    setTimezone('Asia/Kolkata');
  }

  return (
    <div className="fixed left-[300px] top-20 z-50 w-80 rounded-xl border border-white/[0.08] bg-[#11161e]/95 p-4 shadow-2xl backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-bold tracking-wider text-slate-200">
          WORKFLOW SCHEDULES
        </h3>

        <span className="text-[10px] text-slate-500">
          {schedules.length} schedules
        </span>
      </div>

      <div className="space-y-3">
        <input
          value={cron}
          onChange={(e) => setCron(e.target.value)}
          placeholder="Cron expression"
          className="w-full rounded-lg border border-white/10 bg-[#0b0e13] px-3 py-2 text-xs text-white outline-none focus:border-sky-400/50"
        />

        <input
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="Timezone"
          className="w-full rounded-lg border border-white/10 bg-[#0b0e13] px-3 py-2 text-xs text-white outline-none focus:border-sky-400/50"
        />

        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-400 transition hover:bg-sky-500/25 disabled:opacity-50"
        >
          {loading
            ? 'Saving...'
            : editingId
              ? 'Update Schedule'
              : 'Create Schedule'}
        </button>

        {editingId && (
          <button
            onClick={cancelEditing}
            className="w-full text-xs text-slate-500 hover:text-white"
          >
            Cancel editing
          </button>
        )}
      </div>

      <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
        {schedules.map((schedule) => (
          <div
            key={schedule.id}
            className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-200">
                {schedule.cronExpression}
              </span>

              <span
                className={`text-[10px] font-bold ${
                  schedule.active ? 'text-emerald-400' : 'text-slate-500'
                }`}
              >
                {schedule.active ? 'ACTIVE' : 'INACTIVE'}
              </span>
            </div>

            <p className="mt-1 text-[10px] text-slate-500">
              {schedule.timezone}
            </p>

            <div className="mt-3 flex gap-3 text-[10px]">
              <button
                onClick={() => handleToggle(schedule)}
                className="text-sky-400 hover:text-sky-300"
              >
                {schedule.active ? 'Deactivate' : 'Activate'}
              </button>

              <button
                onClick={() => handleEdit(schedule)}
                className="text-amber-400 hover:text-amber-300"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(schedule.id)}
                className="text-red-400 hover:text-red-300"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {schedules.length === 0 && (
          <p className="py-4 text-center text-xs text-slate-500">
            No schedules created yet.
          </p>
        )}
      </div>
    </div>
  );
}