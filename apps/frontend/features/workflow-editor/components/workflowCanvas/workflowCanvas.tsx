import React, { useRef } from 'react';

import ReactFlow, {
  Edge,
  Node,
  Connection,
  EdgeChange,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
} from 'reactflow';

import 'reactflow/dist/style.css';
import styles from './workflowCanvas.module.css';

import { nodeTypes } from '../../types/node-types';

interface WorkflowCanvasProps {
  nodes: Node[];
  edges: Edge[];

  onNodesChange: any;
  onEdgesChange: (changes: EdgeChange[]) => void;

  onConnect: (connection: Connection) => void;

  onEdgeUpdate: (oldEdge: Edge, newConnection: Connection) => void;

  onNodeDragStop: (event: any, node: Node) => void;

  onNodeClick: (
    event: React.MouseEvent,
    node: Node
  ) => void;
}

export function WorkflowCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onEdgeUpdate,
  onNodeDragStop,
  onNodeClick,
}: WorkflowCanvasProps) {
  const edgeUpdated = useRef(false);

  return (
    <div className={styles.canvas}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeUpdate={(oldEdge, newConnection) => {
          edgeUpdated.current = true;
          onEdgeUpdate(oldEdge, newConnection);
        }}
        onEdgeUpdateStart={() => {
          edgeUpdated.current = false;
        }}
        onEdgeUpdateEnd={(_, edge) => {
          if (!edgeUpdated.current) {
            onEdgesChange([
              {
                type: 'remove',
                id: edge.id,
              },
            ]);
          }

          edgeUpdated.current = false;
        }}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={onNodeClick}
        edgesUpdatable
        defaultEdgeOptions={{
          type: 'smoothstep',
          style: {
            stroke: '#64748b',
            strokeWidth: 1.8,
          },
        }}
        connectionLineStyle={{
          stroke: '#60a5fa',
          strokeWidth: 2,
        }}
        minZoom={0.2}
        maxZoom={2}
        panOnScroll
        zoomOnScroll={false}
        zoomOnPinch
        nodesDraggable
        nodesConnectable
        elementsSelectable
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#303744"
        />

        <Controls
          showInteractive={false}
          className={styles.controls}
        />

        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'trigger':
                return '#34d399';
              case 'http':
                return '#38bdf8';
              case 'debug':
                return '#fbbf24';
              case 'if':
                return '#a78bfa';
              default:
                return '#64748b';
            }
          }}
          maskColor="rgba(5, 8, 14, 0.75)"
          className={styles.minimap}
        />
      </ReactFlow>
    </div>
  );
}

