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

import styles from './ScheduleManager.module.css';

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
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>WORKFLOW SCHEDULES</h3>

        <span className={styles.scheduleCount}>
          {schedules.length} schedules
        </span>
      </div>

      <div className={styles.form}>
        <input
          value={cron}
          onChange={(e) => setCron(e.target.value)}
          placeholder="Cron expression"
          className={styles.input}
        />

        <input
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="Timezone"
          className={styles.input}
        />

        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className={styles.saveButton}
        >
          {loading
            ? 'Saving...'
            : editingId
              ? 'Update Schedule'
              : 'Create Schedule'}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={cancelEditing}
            className={styles.cancelButton}
          >
            Cancel editing
          </button>
        )}
      </div>

      <div className={styles.scheduleList}>
        {schedules.map((schedule) => (
          <div key={schedule.id} className={styles.scheduleCard}>
            <div className={styles.scheduleHeader}>
              <span className={styles.cronExpression}>
                {schedule.cronExpression}
              </span>

              <span
                className={`${styles.status} ${
                  schedule.active ? styles.active : styles.inactive
                }`}
              >
                {schedule.active ? 'ACTIVE' : 'INACTIVE'}
              </span>
            </div>

            <p className={styles.timezone}>{schedule.timezone}</p>

            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => handleToggle(schedule)}
                className={styles.toggleAction}
              >
                {schedule.active ? 'Deactivate' : 'Activate'}
              </button>

              <button
                type="button"
                onClick={() => handleEdit(schedule)}
                className={styles.editAction}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(schedule.id)}
                className={styles.deleteAction}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {schedules.length === 0 && (
          <p className={styles.emptyState}>
            No schedules created yet.
          </p>
        )}
      </div>
    </div>
  );
}