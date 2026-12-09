import { Handle, Position } from 'reactflow';
import styles from './IfNode.module.css';

export function IfNode() {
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
            <path d="M12 3v6" />
            <path d="M12 9 6 15" />
            <path d="M12 9 18 15" />
            <path d="M6 15v5" />
            <path d="M18 15v5" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>CONDITION</div>
          <div className={styles.subtitle}>Conditional branching</div>
        </div>

        <div className={styles.badge}>IF</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>IF Condition</div>

        <div className={styles.description}>
          Evaluate an expression and choose a path.
        </div>
      </div>

      {/* Branch outputs */}
      <div className={styles.branches}>
        <div className={styles.branchLabels}>
          <span className={styles.trueLabel}>TRUE</span>
          <span className={styles.falseLabel}>FALSE</span>
        </div>

        <div className={styles.branchIndicators}>
          <div className={styles.trueIndicator} />
          <div className={styles.falseIndicator} />
        </div>
      </div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className={styles.inputHandle}
      />

      {/* TRUE output */}
      <Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: '65%' }}
        className={styles.trueHandle}
      />

      {/* FALSE output */}
      <Handle
        type="source"
        position={Position.Right}
        id="false"
        style={{ top: '85%' }}
        className={styles.falseHandle}
      />
    </div>
  );
}