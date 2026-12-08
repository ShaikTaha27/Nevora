import { WorkflowGraph } from "../types/workflow-graph";

export class GraphUtils {
    static findStartNode(
        graph: WorkflowGraph
    ){
        const targets = new Set(
            graph.edges.map(
                (edge)=> edge.target
            )
        )

        return graph.nodes.find((node)=> !targets.has(node.id))
    }

    static getNextNodes(
        graph: WorkflowGraph,
        nodeId: string,
    ){
        const outgoing = graph.edges.filter((edge)=>edge.source === nodeId)

        return outgoing.map((edge)=> graph.nodes.find((node)=> node.id === edge.target))
        .filter(Boolean)
    }
    
    static getNextNode(
  graph: WorkflowGraph,
  nodeId: string,
) {
  const outgoing = graph.edges.filter(
    (edge) => edge.source === nodeId
  );

  const nextEdge = outgoing[0];

  if (!nextEdge) {
    return undefined;
  }

  return graph.nodes.find(
    (node) => node.id === nextEdge.target
  );
}

static getNextNodeByHandle(
  graph: WorkflowGraph,
  nodeId: string,
  sourceHandle?: string,
) {
  const outgoing = graph.edges.filter(
    (edge) => edge.source === nodeId,
  );

  const nextEdge = outgoing.find(
    (edge) => edge.sourceHandle === sourceHandle,
  );

  if (!nextEdge) {
    return undefined;
  }

  return graph.nodes.find(
    (node) => node.id === nextEdge.target,
  );
}

static getIncomingEdges(
  graph: WorkflowGraph,
  nodeId: string,
) {
  return graph.edges.filter(
    edge=> edge.target === nodeId,
  )
}

static getOutgoingEdges(
  graph: WorkflowGraph,
  nodeId: string,
) {
  return graph.edges.filter(
    edge=> edge.source === nodeId,
  )
}


static validateGraph(graph: WorkflowGraph): void {
  const nodeIds = new Set(
    graph.nodes.map(node => node.id),
  );

  if (nodeIds.size !== graph.nodes.length) {
    throw new Error('Workflow contains duplicate node IDs');
  }

  for (const edge of graph.edges) {
    if (!nodeIds.has(edge.source)) {
      throw new Error(`Unknown source node: ${edge.source}`);
    }

    if (!nodeIds.has(edge.target)) {
      throw new Error(`Unknown target node: ${edge.target}`);
    }

    if (edge.source === edge.target) {
      throw new Error(`Node cannot connect to itself: ${edge.source}`);
    }
  }

  const startNodes = graph.nodes.filter(node =>
    !graph.edges.some(edge => edge.target === node.id),
  );

  if (startNodes.length !== 1) {
    throw new Error(
      `Workflow must have exactly one starting node. Found: ${startNodes.length}`,
    );
  }
}

}