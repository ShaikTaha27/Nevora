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
  NodeChange
} from 'reactflow';

import 'reactflow/dist/style.css';

import { runWorkflow } from '@/features/execution/api';

import { ExecutionDetail } from '@/features/workflow-editor/components/ExecutionDetails';
import { NodePalette } from '@/features/workflow-editor/components/NodePalette';
import { WorkflowCanvas } from '@/features/workflow-editor/components/workflowCanvas';
import { PropertiesPanel } from '@/features/workflow-editor/components/PropertiesPanel';
import { ScheduleManager } from '@/features/workflow-editor/components/ScheduleManager';
import { WebhookManager } from '@/features/workflow-editor/components/WebhookManager';

import { ExecutionHistory } from '@/components/ExecutionHistory';
import { QueueMonitor } from '@/components/QueueMonitor';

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
  updateEdge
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
  const[addNodeCalls, setAddNodeCalls] = useState(0)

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

  async function onReconnect(
    oldEdge: Edge,
    newConnection: Connection,
  ) {
    if (!newConnection.source || !newConnection.target) return;

    try{
      await updateEdge(
        oldEdge.id,
        newConnection.source,
        newConnection.target,
        newConnection.sourceHandle ?? null,
      );

      setEdges((currentEdges)=>
        currentEdges.map((edge)=>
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
      )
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
    setAddNodeCalls((count)=>count+1);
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
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b0e13] text-white">

      {/* WORKFLOW CANVAS */}
      <WorkflowCanvas
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={(_, node) => setSelectedNode(node)}
        onEdgeUpdate = {onReconnect}
      />

      {/* TOP TOOLBAR */}
      <header className="absolute left-0 right-0 top-0 z-40 flex h-[68px] items-center justify-between border-b border-white/[0.07] bg-[#10151d]/95 px-6 shadow-lg backdrop-blur-xl">

        <div className="flex items-center gap-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 transition hover:opacity-80"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">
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

            <span className="text-lg font-bold tracking-tight text-slate-100">
              nevora<span className="text-sky-400">.</span>
            </span>
          </Link>

          <div className="h-7 w-px bg-white/[0.09]" />

          <div>
            <p className="text-sm font-semibold text-slate-200">
              Workflow Editor
            </p>
            <p className="mt-0.5 text-[10px] text-slate-500">
              Visual automation workspace
            </p>
          </div>
        </div>

        {/* WORKFLOW ACTIONS */}
        <div className="flex items-center gap-4">

          <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-medium text-slate-400">
              WORKFLOW
            </span>
            <span className="max-w-[150px] truncate font-mono text-[10px] text-slate-300">
              {workflowId}
            </span>
          </div>

          <button
            onClick={() => {
              setShowSchedules(!showSchedules);
              setShowWebhooks(false);
            }}
            className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
          >
            {showSchedules ? 'Close Schedules' : 'Schedules'}
          </button>

          <button
            onClick={() => {
              setShowWebhooks(!showWebhooks);
              setShowSchedules(false);
            }}
            className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
          >
            {showWebhooks ? 'Close Webhooks' : 'Webhooks'}
          </button>

          <button
            type="button"
            onClick={handleRunWorkflow}
            disabled={isRunning}
            className="group flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold text-emerald-400 transition hover:border-emerald-400/50 hover:bg-emerald-500/15 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? (
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-400/30 border-t-emerald-400" />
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
      <div className="absolute left-0 top-[68px] z-20">
        <NodePalette
          onAddTrigger={() => handleAddNode('trigger', 'Manual trigger')}
          onAddHttp={() => handleAddNode('http', 'HTTP Request')}
          onAddDebug={() => handleAddNode('debug', 'Debug Output')}
          onAddIf={() => handleAddNode('if', 'IF Condition')}
        />
      </div>

      {/* PROPERTIES PANEL */}
      <PropertiesPanel
        selectedNode={selectedNode}
        onLabelChange={handleLabelChange}
        onDelete={handleDeleteNode}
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
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#11161e]/90 px-4 py-2.5 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-semibold text-slate-400">
            WORKSPACE READY
          </span>
        </div>

        <div className="h-3 w-px bg-white/10" />

        <span className="text-[10px] text-slate-500">
          {nodes.length} nodes
        </span>

        <span className="text-[10px] text-amber-400">
          Add calls: {addNodeCalls}
        </span>

        <span className="text-[10px] text-slate-500">
          {edges.length} connections
        </span>
      </div>

      {/* QUEUE MONITOR */}
      <QueueMonitor />

    </div>
  );
}