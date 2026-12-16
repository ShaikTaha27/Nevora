import { Handle, Position } from 'reactflow';
import styles from './LoopNode.module.css';

export function LoopNode({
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
            <path d="M4 7h16l-3-3" />
            <path d="M20 7l-3 3" />
            <path d="M20 17H4l3 3" />
            <path d="M4 17l3-3" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>LOOP</div>
          <div className={styles.subtitle}>Iterate over items</div>
        </div>

        <div className={styles.badge}>ITERATE</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>
        <div className={styles.description}>
          Process each item in an array
        </div>
      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className={styles.handle}
      />

      {/* Loop body output */}
      <Handle
        id="loop"
        type="source"
        position={Position.Right}
        style={{ top: '65%' }}
        className={styles.handle}
      />

      {/* Done output */}
      <Handle
        id="done"
        type="source"
        position={Position.Right}
        style={{ top: '85%' }}
        className={styles.handle}
      />
    </div>
  );
}