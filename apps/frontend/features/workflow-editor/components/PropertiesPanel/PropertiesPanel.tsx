'use client';

import { useEffect, useState } from 'react';
import { Node } from 'reactflow';
import { updateNodeData } from '@/features/nodes/api';
import styles from './PropertiesPanel.module.css';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  onLabelChange: (newLabel: string) => void;
  onDelete: () => void;
  onDataChange: (data: Record<string, any>) => void;
}

const nodeStyles: Record<
  string,
  {
    color: string;
    background: string;
    border: string;
    description: string;
    icon: string;
  }
> = {
  trigger: {
    color: styles.emeraldText,
    background: styles.emeraldBackground,
    border: styles.emeraldBorder,
    description: 'Workflow entry point',
    icon: '⚡',
  },
  http: {
    color: styles.skyText,
    background: styles.skyBackground,
    border: styles.skyBorder,
    description: 'External API connection',
    icon: '↗',
  },
  debug: {
    color: styles.amberText,
    background: styles.amberBackground,
    border: styles.amberBorder,
    description: 'Execution inspection',
    icon: '</>',
  },
  if: {
    color: styles.violetText,
    background: styles.violetBackground,
    border: styles.violetBorder,
    description: 'Conditional branching',
    icon: '⑂',
  },

  ai: {
  color: styles.skyText,
  background: styles.skyBackground,
  border: styles.skyBorder,
  description: 'LLM-powered generation',
  icon: '✧',
},
};

export function PropertiesPanel({
  selectedNode,
  onLabelChange,
  onDelete,
  onDataChange,
}: PropertiesPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [key, setKey] = useState('');
  const [expression, setExpression] = useState('');
  const [method, setMethod] = useState('GET');
  const [equals, setEquals] = useState('');
  const [prompt, setPrompt] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1000);
  const [switchCases, setSwitchCases] = useState< { value: string; handle: string }[]>([]);
  const [defaultHandle, setDefaultHandle] = useState('default');
  

  useEffect(() => {
    setLabel(selectedNode?.data.label ?? '');
    setEquals(selectedNode?.data.equals ?? '');
    setUrl(selectedNode?.data.url ?? '');
    setExpression(selectedNode?.data.expression ?? '');
    setMethod(selectedNode?.data.method ?? 'GET');
    setKey(selectedNode?.data.key ?? '');
    setPrompt(selectedNode?.data.prompt?? '');
    setSystemPrompt(selectedNode?.data.systemPrompt ?? '');
    setTemperature(selectedNode?.data.temperature ?? 0.7);
    setMaxTokens(selectedNode?.data.maxTokens ?? 1000);
    setSwitchCases(selectedNode?.data.cases ?? []);
    setDefaultHandle(selectedNode?.data.defaultHandle ?? 'default');
  }, [selectedNode]);

  function addSwitchCase() {
  const nextCase = {
    value: '',
    handle: `case-${switchCases.length + 1}`,
  };

  const updatedCases = [...switchCases, nextCase];

  setSwitchCases(updatedCases);
  updateNodeData(selectedNode!.id, { cases: updatedCases });
  onDataChange({ cases: updatedCases });
}

  const style =
    nodeStyles[selectedNode?.type ?? ''] ?? nodeStyles.trigger;

  return (
    <aside className={styles.inspector}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open node inspector"
        title="Node Inspector"
        className={styles.toggle}
      >
        <svg
          className={styles.toggleIcon}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 1.7-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L8 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.7v-2.4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L8 8.6l1.7-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.7 1.7-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" />
        </svg>
      </button>

      <div className={`${styles.panel} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <div>
            <div className={styles.brand}>NEVORA</div>
            <h2 className={styles.title}>Node Inspector</h2>
          </div>

          <span className={styles.headerIcon}>⚙</span>
        </div>

        {!selectedNode ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⚙</div>

            <p className={styles.emptyTitle}>Nothing selected</p>

            <p className={styles.emptyDescription}>
              Select a node on the canvas to configure its properties.
            </p>
          </div>
        ) : (
          <>
            <div className={styles.selectedNodeSection}>
              <div
                className={`${styles.selectedNode} ${style.background} ${style.border}`}
              >
                <div
                  className={`${styles.selectedNodeIcon} ${style.border} ${style.color}`}
                >
                  <span>{style.icon}</span>
                </div>

                <div className={styles.selectedNodeInfo}>
                  <p className={`${styles.selectedNodeType} ${style.color}`}>
                    {selectedNode.type?.toUpperCase()}
                  </p>

                  <p className={styles.selectedNodeDescription}>
                    {style.description}
                  </p>
                </div>

                <span className={styles.onlineIndicator} />
              </div>
            </div>

            <div className={styles.configuration}>
              {/* General */}
              <section>
                <div className={styles.sectionHeader}>
                  <h3 className={styles.sectionTitle}>GENERAL</h3>
                  <span className={styles.sectionHint}>Basic settings</span>
                </div>

                <label className={styles.label}>NODE LABEL</label>

                <input
                  value={label}
                  onChange={(e) => {
                    setLabel(e.target.value);
                    onLabelChange(e.target.value);
                  }}
                  className={styles.input}
                  placeholder="Enter node name"
                />

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>NODE TYPE</label>

                  <div className={styles.readOnlyField}>
                    {selectedNode.type}
                  </div>
                </div>
              </section>

              {/* HTTP */}
              {selectedNode.type === 'http' && (
                <section className={styles.configurationSection}>
                  <h3 className={styles.sectionTitle}>
                    REQUEST CONFIGURATION
                  </h3>

                  <label className={styles.label}>HTTP METHOD</label>

                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { method });
                    }}
                    className={styles.input}
                  >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="PATCH">PATCH</option>
                    <option value="DELETE">DELETE</option>
                  </select>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>REQUEST URL</label>

                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { url });
                      }}
                      placeholder="https://example.com"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>NODE KEY</label>

                    <input
                      type="text"
                      value={key}
                      onChange={(e) => setKey(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { key });
                      }}
                      placeholder="http"
                      className={styles.input}
                    />

                    <p className={styles.fieldHint}>
                      Used to reference this node's output in expressions.
                    </p>
                  </div>
                </section>
              )}

              {/* AI */}
              {selectedNode.type === 'ai' && (
                <section className={styles.configurationSection}>
                  <h3 className={styles.sectionTitle}>AI CONFIGURATION</h3>

                  <label className={styles.label}>SYSTEM PROMPT</label>
                  <textarea
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { systemPrompt });
                    }}
                    placeholder="You are a helpful assistant..."
                    className={styles.input}
                    rows={4}
                  />

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>USER PROMPT</label>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { prompt });
                      }}
                      placeholder="Summarize this data: {{http.data}}"
                      className={styles.input}
                      rows={5}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>TEMPERATURE</label>
                    <input
                      type="number"
                      min="0"
                      max="2"
                      step="0.1"
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { temperature });
                      }}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>MAX TOKENS</label>
                    <input
                      type="number"
                      min="1"
                      value={maxTokens}
                      onChange={(e) => setMaxTokens(Number(e.target.value))}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { maxTokens });
                      }}
                      className={styles.input}
                    />
                  </div>
                </section>
              )}

              {/* Debug */}
              {selectedNode.type === 'debug' && (
                <section className={styles.configurationSection}>
                  <h3 className={styles.sectionTitle}>
                    DEBUG CONFIGURATION
                  </h3>

                  <label className={styles.label}>EXPRESSION</label>

                  <input
                    type="text"
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { expression });
                    }}
                    placeholder="{{http.data.url}}"
                    className={styles.input}
                  />

                  <p className={styles.fieldHint}>
                    Expression to inspect during workflow execution.
                  </p>
                </section>
              )}

              {/* IF */}
              {selectedNode.type === 'if' && (
                <section className={styles.configurationSection}>
                  <h3 className={styles.sectionTitle}>
                    CONDITION CONFIGURATION
                  </h3>

                  <label className={styles.label}>EXPRESSION</label>

                  <input
                    type="text"
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { expression });
                    }}
                    placeholder="{{trigger.input.body.name}}"
                    className={styles.input}
                  />

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>EQUALS</label>

                    <input
                      type="text"
                      value={equals}
                      onChange={(e) => setEquals(e.target.value)}
                      onBlur={async () => {
                        await updateNodeData(selectedNode.id, { equals });
                      }}
                      placeholder="Expected value"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.branchOutputs}>
                    <p className={styles.branchTitle}>BRANCH OUTPUTS</p>

                    <div className={styles.branchList}>
                      <span className={styles.trueBranch}>
                        <span />
                        TRUE
                      </span>

                      <span className={styles.falseBranch}>
                        <span />
                        FALSE
                      </span>
                    </div>
                  </div>
                </section>
              )}
            </div>

              {/* SWITCH */}
              {selectedNode.type === 'switch' && (
                <section className={styles.configurationSection}>
                  <h3 className={styles.sectionTitle}>
                    SWITCH CONFIGURATION
                  </h3>

                  <label className={styles.label}>EXPRESSION</label>

                  <input
                    type="text"
                    value={expression}
                    onChange={(e) => setExpression(e.target.value)}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, { expression });
                    }}
                    placeholder="{{trigger.input.body.status}}"
                    className={styles.input}
                  />

                  <button
                    type="button"
                    onClick={addSwitchCase}
                    className={styles.input}
                  >
                    + Add Case
                  </button>
                </section>
              )}

            <div className={styles.footer}>
              <button
                type="button"
                onClick={onDelete}
                className={styles.deleteButton}
              >
                <span>⌫</span>
                Delete Node
              </button>

              {switchCases.map((item, index) => (
                <div key={item.handle} className={styles.fieldGroup}>
                  <label className={styles.label}>CASE {index + 1} VALUE</label>

                  <input
                    type="text"
                    value={item.value}
                    onChange={(e) => {
                      const updatedCases = [...switchCases];
                      updatedCases[index].value = e.target.value;
                      setSwitchCases(updatedCases);
                    }}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, {
                        cases: switchCases,
                      });
                      onDataChange({ cases: switchCases });
                    }}
                    placeholder="Expected value"
                    className={styles.input}
                  />

                  <label className={styles.label}>OUTPUT HANDLE</label>

                  <input
                    type="text"
                    value={item.handle}
                    onChange={(e) => {
                      const updatedCases = [...switchCases];
                      updatedCases[index].handle = e.target.value;
                      setSwitchCases(updatedCases);
                    }}
                    onBlur={async () => {
                      await updateNodeData(selectedNode.id, {
                        cases: switchCases,
                      });
                      onDataChange({ cases: switchCases });
                    }}
                    className={styles.input}
                  />
                </div>
              ))}

              <div className={styles.fieldGroup}>
                <label className={styles.label}>DEFAULT OUTPUT HANDLE</label>

                <input
                  type="text"
                  value={defaultHandle}
                  onChange={(e) => setDefaultHandle(e.target.value)}
                  onBlur={async () => {
                    await updateNodeData(selectedNode.id, { defaultHandle });
                    onDataChange({ defaultHandle });
                  }}
                  className={styles.input}
                />

                <p className={styles.fieldHint}>
                  Used when no case matches the expression.
                </p>
              </div>

              <p className={styles.footerHint}>
                Changes save when you leave a field.
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}