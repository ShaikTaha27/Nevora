'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

import {
  Node,
  useNodesState,
  Edge,
  Connection,
  EdgeChange,
  applyEdgeChanges,
  NodeChange,
} from 'reactflow';

import 'reactflow/dist/style.css';

import styles from './workflow.module.css';

import { runWorkflow } from '@/features/execution/api';

import { ExecutionDetail } from '@/features/workflow-editor/components/ExecutionDetails/ExecutionDetails';
import { NodePalette } from '@/features/workflow-editor/components/NodePalette/NodePalette';
import { WorkflowCanvas } from '@/features/workflow-editor/components/workflowCanvas/workflowCanvas';
import { PropertiesPanel } from '@/features/workflow-editor/components/PropertiesPanel/PropertiesPanel';
import { ScheduleManager } from '@/features/workflow-editor/components/ScheduleManager/ScheduleManager';
import { WebhookManager } from '@/features/workflow-editor/components/WebhookManager/WebhookManager';

import { ExecutionHistory } from '@/components/ExecutionHistory/ExecutionHistory';
import { QueueMonitor } from '@/components/QueueMonitor/QueueMonitor';

import {
  getWorkflowNodes,
  createNode,
  updateNodePosition,
  deleteNode,
} from '@/features/nodes/api';

import {
  getWorkflowEdges,
  createEdge,
  deleteEdge,
  updateEdge,
} from '@/features/edges/api';

import { WorkflowNode } from '@/types/node';
import { WorkflowEdge } from '@/types/edge';

export default function WorkflowPage() {
  const params = useParams();
  const workflowId = params.id as string;

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedExecutionId, setSelectedExecutionId] = useState<string | null>(null);

  const [executionRefreshKey, setExecutionRefreshKey] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const [showSchedules, setShowSchedules] = useState(false);
  const [showWebhooks, setShowWebhooks] = useState(false);
  const [addNodeCalls, setAddNodeCalls] = useState(0);

  // Load nodes
  async function loadNodes() {
    try {
      const response = await getWorkflowNodes(workflowId);

      const flowNodes: Node[] = response.data.map(
        (node: WorkflowNode) => ({
          id: node.id,
          type: node.type,
          position: {
            x: node.positionX,
            y: node.positionY,
          },
          data: {
            ...node.data,
            label: node.data?.label ?? node.type,
          },
        }),
      );

      setNodes(flowNodes);
    } catch (error) {
      console.error(error);
    }
  }

  // Load edges
  async function loadEdges() {
    try {
      const response = await getWorkflowEdges(workflowId);

      const flowEdges: Edge[] = response.data.map(
        (edge: WorkflowEdge) => ({
          id: edge.id,
          source: edge.sourceNodeId,
          target: edge.targetNodeId,
          sourceHandle: edge.sourceHandle ?? null,
        }),
      );

      setEdges(flowEdges);
    } catch (error) {
      console.error(error);
    }
  }

  // Reconnect an existing edge
  async function onReconnect(
    oldEdge: Edge,
    newConnection: Connection,
  ) {
    if (!newConnection.source || !newConnection.target) return;

    try {
      await updateEdge(
        oldEdge.id,
        newConnection.source,
        newConnection.target,
        newConnection.sourceHandle ?? null,
      );

      setEdges((currentEdges) =>
        currentEdges.map((edge) =>
          edge.id === oldEdge.id
            ? {
                ...edge,
                source: newConnection.source!,
                target: newConnection.target!,
                sourceHandle: newConnection.sourceHandle ?? null,
                targetHandle: newConnection.targetHandle ?? null,
              }
            : edge,
        ),
      );
    } catch (error) {
      console.error('EDGE RECONNECTION FAILED:', error);
      await loadEdges();
    }
  }

  // Save node position
  async function onNodeDragStop(_: any, node: Node) {
    try {
      await updateNodePosition(
        node.id,
        node.position.x,
        node.position.y,
      );
    } catch (error) {
      console.error('POSITION UPDATE FAILED:', error);
    }
  }

  // Add node
  async function handleAddNode(type: string, label: string) {
    setAddNodeCalls((count) => count + 1);

    try {
      await createNode(workflowId, type, label);
      await loadNodes();
    } catch (error) {
      console.error(error);
    }
  }

  // Delete selected node
  async function handleDeleteNode() {
    if (!selectedNode) return;

    try {
      await deleteNode(selectedNode.id);

      setNodes((current) =>
        current.filter((node) => node.id !== selectedNode.id),
      );

      setEdges((current) =>
        current.filter(
          (edge) =>
            edge.source !== selectedNode.id &&
            edge.target !== selectedNode.id,
        ),
      );

      setSelectedNode(null);
    } catch (error) {
      console.error('NODE DELETION FAILED:', error);
    }
  }

  // Connect nodes
  async function onConnect(connection: Connection) {
    if (!connection.source || !connection.target) return;

    try {
      await createEdge(
        workflowId,
        connection.source,
        connection.target,
        connection.sourceHandle ?? null,
      );

      await loadEdges();
    } catch (error) {
      console.error(error);
    }
  }

  // Delete edges
  function handleEdgesChange(changes: EdgeChange[]) {
    setEdges((currentEdges) =>
      applyEdgeChanges(changes, currentEdges),
    );

    for (const change of changes) {
      if (change.type === 'remove') {
        deleteEdge(change.id).catch((error) => {
          console.error('EDGE DELETION FAILED:', error);
          loadEdges();
        });
      }
    }
  }

  // Handle node changes
  function handleNodesChange(changes: NodeChange[]) {
    onNodesChange(changes);

    for (const change of changes) {
      if (change.type === 'remove') {
        deleteNode(change.id).catch((error) => {
          console.error('NODE DELETION FAILED:', error);
          loadNodes();
        });
      }
    }
  }

  // Update selected node label
  function handleLabelChange(newLabel: string) {
    if (!selectedNode) return;

    setNodes((current) =>
      current.map((node) =>
        node.id === selectedNode.id
          ? {
              ...node,
              data: {
                ...node.data,
                label: newLabel,
              },
            }
          : node,
      ),
    );

    setSelectedNode((current) =>
      current
        ? {
            ...current,
            data: {
              ...current.data,
              label: newLabel,
            },
          }
        : null,
    );
  }

  function handleNodeDataChange(data: Record<string, any>) {
      if (!selectedNode) return;

      setNodes((current) =>
        current.map((node) =>
          node.id === selectedNode.id
            ? { ...node, data: { ...node.data, ...data } }
            : node,
        ),
      );

  setSelectedNode((current) =>
    current
      ? { ...current, data: { ...current.data, ...data } }
      : null,
  );
}

  // Run workflow
  async function handleRunWorkflow() {
    if (isRunning) return;

    setIsRunning(true);

    try {
      const response = await runWorkflow(workflowId);

      console.log('WORKFLOW RESULT:', response.data);

      setExecutionRefreshKey((current) => current + 1);
    } catch (error) {
      console.error('WORKFLOW EXECUTION FAILED:', error);
    } finally {
      setIsRunning(false);
    }
  }

  // Initial loading
  useEffect(() => {
    loadNodes();
    loadEdges();
  }, []);

  return (
    <main className={styles.workspace}>
      {/* WORKFLOW CANVAS */}
      <WorkflowCanvas
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={(_, node) => setSelectedNode(node)}
        onEdgeUpdate={onReconnect}
      />

      {/* TOP TOOLBAR */}
      <header className={styles.toolbar}>
        <div className={styles.toolbarBrand}>
          <Link href="/dashboard" className={styles.brandLink}>
            <div className={styles.brandIcon}>
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z" />
              </svg>
            </div>

            <span className={styles.brandName}>
              nevora<span className={styles.brandAccent}>.</span>
            </span>
          </Link>

          <div className={styles.toolbarDivider} />

          <div className={styles.pageIdentity}>
            <p className={styles.pageTitle}>Workflow Editor</p>
            <p className={styles.pageSubtitle}>
              Visual automation workspace
            </p>
          </div>
        </div>

        {/* WORKFLOW ACTIONS */}
        <div className={styles.toolbarActions}>
          <div className={styles.workflowBadge}>
            <span className={styles.statusDot} />
            <span className={styles.workflowLabel}>WORKFLOW</span>
            <span className={styles.workflowId}>{workflowId}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowSchedules(!showSchedules);
              setShowWebhooks(false);
            }}
            className={`${styles.toolbarButton} ${
              showSchedules ? styles.toolbarButtonActive : ''
            }`}
          >
            {showSchedules ? 'Close Schedules' : 'Schedules'}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowWebhooks(!showWebhooks);
              setShowSchedules(false);
            }}
            className={`${styles.toolbarButton} ${
              showWebhooks ? styles.toolbarButtonActive : ''
            }`}
          >
            {showWebhooks ? 'Close Webhooks' : 'Webhooks'}
          </button>

          <button
            type="button"
            onClick={handleRunWorkflow}
            disabled={isRunning}
            className={styles.runButton}
          >
            {isRunning ? (
              <span className={styles.spinner} />
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M7 4.5v15l12-7.5-12-7.5Z" />
              </svg>
            )}

            {isRunning ? 'Running...' : 'Run Workflow'}
          </button>
        </div>
      </header>

      {/* NODE LIBRARY */}
      <div className={styles.nodePalette}>
        <NodePalette
          onAddTrigger={() => handleAddNode('trigger', 'Manual trigger')}
          onAddHttp={() => handleAddNode('http', 'HTTP Request')}
          onAddDebug={() => handleAddNode('debug', 'Debug Output')}
          onAddIf={() => handleAddNode('if', 'IF Condition')}
          onAddAi={()=> handleAddNode('ai', 'AI Generation')}
          onAddLoop={()=> handleAddNode('loop', 'Loop')}
          onAddLoopEnd={() => handleAddNode('loopEnd', 'Loop End')}
          onAddMerge={()=> handleAddNode('merge', 'Merge')}
          onAddSwitch={()=> handleAddNode('switch', 'Switch')}
        />
      </div>

      {/* PROPERTIES PANEL */}
      <PropertiesPanel
        selectedNode={selectedNode}
        onLabelChange={handleLabelChange}
        onDelete={handleDeleteNode}
        onDataChange={handleNodeDataChange}
      />

      {/* EXECUTION HISTORY */}
      <ExecutionHistory
        workflowId={workflowId}
        refreshKey={executionRefreshKey}
        onSelect={(execution) => {
          setSelectedExecutionId(execution.id);
        }}
      />

      {/* EXECUTION DETAILS */}
      {selectedExecutionId && (
        <ExecutionDetail
          workflowId={workflowId}
          executionId={selectedExecutionId}
          onClose={() => setSelectedExecutionId(null)}
        />
      )}

      {/* SCHEDULE MANAGER */}
      {showSchedules && (
        <ScheduleManager workflowId={workflowId} />
      )}

      {/* WEBHOOK MANAGER */}
      {showWebhooks && (
        <WebhookManager workflowId={workflowId} />
      )}

      {/* BOTTOM STATUS BAR */}
      <div className={styles.statusBar}>
        <div className={styles.statusGroup}>
          <span className={styles.statusDot} />
          <span className={styles.statusText}>WORKSPACE READY</span>
        </div>

        <div className={styles.statusDivider} />

        <span className={styles.statusMetric}>
          {nodes.length} nodes
        </span>

        <span className={styles.addCallsMetric}>
          Add calls: {addNodeCalls}
        </span>

        <span className={styles.statusMetric}>
          {edges.length} connections
        </span>
      </div>

      {/* QUEUE MONITOR */}
      <QueueMonitor />
    </main>
  );
}