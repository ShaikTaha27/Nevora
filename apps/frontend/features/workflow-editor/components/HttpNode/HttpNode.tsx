import { Handle, Position } from 'reactflow';
import styles from './HttpNode.module.css';

export function HttpNode({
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
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a15 15 0 0 1 0 18" />
            <path d="M12 3a15 15 0 0 0 0 18" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>HTTP REQUEST</div>
          <div className={styles.subtitle}>External connection</div>
        </div>

        <div className={styles.badge}>HTTP</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          <span className={styles.requestBadge}>REQUEST</span>

          <span className={styles.hint}>
            Sends data to an endpoint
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