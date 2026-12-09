import { Handle, Position } from 'reactflow';
import styles from './DebugNode.module.css';

export function DebugNode({
  data,
}: {
  data: { label: string };
}) {
  return (
    <div className={styles.node}>
      {/* Header */}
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
            <path d="M8 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
            <path d="M16 5h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3" />
            <path d="m10 9-2 3 2 3" />
            <path d="m14 9 2 3-2 3" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>DEBUG OUTPUT</div>
          <div className={styles.subtitle}>Inspect execution data</div>
        </div>

        <div className={styles.badge}>LOG</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          <span className={styles.inspectBadge}>INSPECT</span>

          <span className={styles.hint}>
            View node input and output
          </span>
        </div>
      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className={styles.handle}
      />

      {/* Output */}
      <Handle
        type="source"
        position={Position.Right}
        className={styles.handle}
      />
    </div>
  );
}