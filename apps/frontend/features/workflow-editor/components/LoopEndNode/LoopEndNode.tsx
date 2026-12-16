import { Handle, Position } from 'reactflow';
import styles from './LoopEndNode.module.css';

export function LoopEndNode({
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
            <path d="M4 7h16" />
            <path d="m14 3 4 4-4 4" />
            <path d="M20 17H4" />
            <path d="m10 13-4 4 4 4" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>LOOP END</div>
          <div className={styles.subtitle}>Complete iteration</div>
        </div>

        <div className={styles.badge}>END</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          Returns control to the matching Loop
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