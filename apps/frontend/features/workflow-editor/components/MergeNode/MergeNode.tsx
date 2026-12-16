import { Handle, Position } from 'reactflow';
import styles from './MergeNode.module.css';

export function MergeNode({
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
            <path d="M4 5h5l6 7h5" />
            <path d="M4 19h5l6-7" />
            <path d="M15 8l5 4-5 4" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>MERGE</div>
          <div className={styles.subtitle}>Combine multiple inputs</div>
        </div>

        <div className={styles.badge}>JOIN</div>
      </div>

      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>
        <div className={styles.description}>
          Merge data from multiple branches
        </div>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        className={styles.handle}
      />

      <Handle
        type="source"
        position={Position.Right}
        className={styles.handle}
      />
    </div>
  );
}