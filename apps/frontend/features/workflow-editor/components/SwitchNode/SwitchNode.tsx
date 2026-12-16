import { Handle, Position } from 'reactflow';
import styles from './SwitchNode.module.css';

export function SwitchNode({
  data,
}: {
  data: {
    label: string;
    cases?: { value: unknown; handle: string }[];
    defaultHandle?: string;
  };
}) {
  const cases = data.cases ?? [];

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
            <path d="M4 4h5l5 8h6" />
            <path d="M4 20h5l5-8" />
            <path d="M17 8l3 4-3 4" />
          </svg>
        </div>

        <div>
          <div className={styles.heading}>SWITCH</div>
          <div className={styles.subtitle}>Route based on value</div>
        </div>

        <div className={styles.badge}>ROUTE</div>
      </div>

      <div className={styles.content}>
        <div className={styles.label}>{data.label}</div>

        <div className={styles.description}>
          {cases.length} cases configured
        </div>

        <div className={styles.outputs}>
          {cases.map((item) => (
            <div key={item.handle} className={styles.output}>
              <span>{String(item.value)}</span>
              <span className={styles.outputHandle}>
                {item.handle}
              </span>
            </div>
          ))}

          <div className={styles.output}>
            <span>Default</span>
            <span className={styles.outputHandle}>
              {data.defaultHandle ?? 'default'}
            </span>
          </div>
        </div>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        className={styles.handle}
      />

      {cases.map((item, index) => (
        <Handle
          key={item.handle}
          id={item.handle}
          type="source"
          position={Position.Right}
          style={{
            top: `${55 + index * 12}%`,
          }}
          className={styles.handle}
        />
      ))}

      <Handle
        id={data.defaultHandle ?? 'default'}
        type="source"
        position={Position.Right}
        style={{ top: '90%' }}
        className={styles.handle}
      />
    </div>
  );
}