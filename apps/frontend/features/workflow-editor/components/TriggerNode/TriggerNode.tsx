import { Handle, Position } from 'reactflow';
import styles from './TriggerNode.module.css';

export function TriggerNode({
  data,
}: {
  data: { label: string };
}) {
  return (
    <div className={styles.node}>
      <div className={styles.header}>
        <div className={styles.icon}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z" />
          </svg>
        </div>

        <div>
          <div className={styles.title}>TRIGGER</div>
          <div className={styles.subtitle}>Workflow entry point</div>
        </div>

        <div className={styles.indicator} />
      </div>

      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          Starts workflow execution
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className={styles.handle}
      />
    </div>
  );
}