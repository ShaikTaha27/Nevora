'use client';

import { useState, useRef } from 'react';
import styles from './NodePalette.module.css';

interface NodePaletteProps {
  onAddTrigger: () => void;
  onAddHttp: () => void;
  onAddDebug: () => void;
  onAddIf: () => void;
  onAddAi: () => void;
  onAddLoop: ()=> void;
  onAddLoopEnd: ()=> void;
  onAddMerge: ()=> void;
  onAddSwitch: ()=> void;
}

export function NodePalette({
  onAddTrigger,
  onAddHttp,
  onAddDebug,
  onAddIf,
  onAddAi,
  onAddLoop,
  onAddLoopEnd,
  onAddMerge,
  onAddSwitch
}: NodePaletteProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);

    hoverTimer.current = setTimeout(() => {
      setIsOpen(true);
    }, 300);
  };

  const handleMouseLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);

    hoverTimer.current = setTimeout(() => {
      setIsOpen(false);
    }, 400);
  };

  const nodes = [
    {
      name: 'Trigger',
      description: 'Workflow entry point',
      icon: '⚡',
      color: 'emerald',
      action: onAddTrigger,
    },
    {
      name: 'HTTP Request',
      description: 'External API call',
      icon: '↗',
      color: 'sky',
      action: onAddHttp,
    },
    {
      name: 'Debug Output',
      description: 'Inspect workflow data',
      icon: '</>',
      color: 'amber',
      action: onAddDebug,
    },
    {
      name: 'IF Condition',
      description: 'Conditional branching',
      icon: '⑂',
      color: 'violet',
      action: onAddIf,
    },

    {
      name: 'AI Generation',
      description: 'Generate responses with AI',
      icon: '✧',
      color: 'sky',
      action: onAddAi,
    },

    {
      name: 'Loop',
      description: 'Iterate over array items',
      icon: '↻',
      color: 'violet',
      action: onAddLoop,
    },

    {
      name: 'Loop End',
      description: 'Marks the end of a loop iteration',
      icon: '↩',
      color: 'violet',
      action: onAddLoopEnd,
    },

    {
      name: 'Merge',
      description: 'Combine data from multiple branches',
      icon: '⑂',
      color: 'emerald',
      action: onAddMerge,
    },

    {
      name: 'Switch',
      description: 'Route data through multiple cases',
      icon: '⑂',
      color: 'amber',
      action: onAddSwitch,
    },
  ];

  const colorStyles: Record<string, string> = {
    emerald: styles.emerald,
    sky: styles.sky,
    amber: styles.amber,
    violet: styles.violet,
  };

  return (
    <aside className={styles.palette}>
      <div
        className={styles.hoverTrigger}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
      <button
        type="button"
        aria-label="Open node library"
        title="Node Library"
        className={styles.toggle}
      >
        <span className={styles.toggleIcon}>+</span>
      </button>

      <div
        className={`${styles.panel} ${
          isOpen ? styles.panelOpen : styles.panelClosed
        }`}
      >
        <div className={styles.header}>
          <div>
            <div className={styles.brand}>NEVORA</div>

            <h2 className={styles.title}>Node Library</h2>
          </div>

          <span className={styles.count}>09</span>
        </div>

        <div className={styles.nodesSection}>
          <div className={styles.sectionLabel}>COMPONENTS</div>

          <div className={styles.nodeList}>
            {nodes.map((node) => (
              <button
                key={node.name}
                type="button"
                onClick={() => {
                  console.log('PALETTE CLICK:', node.name);
                  node.action();
                }}
                className={styles.nodeButton}
              >
                <div
                  className={`${styles.nodeIcon} ${colorStyles[node.color]}`}
                >
                  {node.icon}
                </div>

                <div className={styles.nodeInfo}>
                  <div className={styles.nodeName}>{node.name}</div>

                  <div className={styles.nodeDescription}>
                    {node.description}
                  </div>
                </div>

                <span className={styles.addIcon}>+</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <span>Workflow components</span>
        </div>
      </div>
      </div>
    </aside>
  );
}