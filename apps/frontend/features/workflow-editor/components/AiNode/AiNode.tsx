import { Handle, Position } from 'reactflow';
import styles from './AiNode.module.css';

export function AiNode({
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
            <path d="M12 3a7 7 0 0 0-4 12.75V19h8v-3.25A7 7 0 0 0 12 3Z" />
            <path d="M9 22h6" />
            <path d="M9 19h6" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>AI GENERATION</div>
          <div className={styles.subtitle}>LLM processing</div>
        </div>

        <div className={styles.badge}>AI</div>
      </div>

      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          <span className={styles.requestBadge}>LLM</span>

          <span className={styles.hint}>
            Generates intelligent responses
          </span>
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