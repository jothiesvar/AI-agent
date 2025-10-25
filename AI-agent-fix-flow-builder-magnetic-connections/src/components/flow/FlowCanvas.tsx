import React, {
  useCallback,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
  useMemo,
} from "react";
import type { ForwardedRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  NodeTypes,
  useNodesState,
  useEdgesState,
  useReactFlow,
  Connection,
  addEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ConversationNode } from "./nodes/ConversationNode";
import { ConditionNode } from "./nodes/ConditionNode";
import { ActionNode } from "./nodes/ActionNode";
import { DataNode } from "./nodes/DataNode";
import { Drawer } from "../ui/Drawer";
import { NodePropertiesPanel } from "./NodePropertiesPanel";
import { IntegrationNode } from "./nodes/IntegrationNode";
interface FlowCanvasProps {
  isPreviewMode: boolean;
}
// Removed placeholder DataNode. Using real DataNode component below.
const nodeTypes: NodeTypes = {
  conversation: ConversationNode,
  condition: ConditionNode,
  action: ActionNode,
  data: DataNode,
  transfer: IntegrationNode,
};
interface FlowCanvasPropsWithAgent extends FlowCanvasProps {
  agentId?: string;
}

export const FlowCanvas = forwardRef(function FlowCanvas(
  { isPreviewMode, agentId }: FlowCanvasPropsWithAgent,
  ref: ForwardedRef<{ runFlow: () => void }>
) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const { initialNodes, initialEdges } = useMemo(() => {
    if (agentId === "1") {
      return {
        initialNodes: [
          {
            id: "1",
            type: "conversation",
            position: { x: 250, y: 100 },
            data: {
              label: "Welcome Message",
              firstMessage: "Hello! How can I assist you today?",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "2",
            type: "condition",
            position: { x: 250, y: 250 },
            data: {
              label: "Intent Detection",
              conditions: ["Support", "Sales", "Other"],
              isPreviewMode,
            },
          },
          {
            id: "3",
            type: "conversation",
            position: { x: 100, y: 400 },
            data: {
              label: "Support Response",
              firstMessage:
                "I understand you need help. Let me connect you with our support team.",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "4",
            type: "conversation",
            position: { x: 400, y: 400 },
            data: {
              label: "Sales Response",
              firstMessage:
                "Interested in our products? I can tell you about our pricing and features.",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "5",
            type: "action",
            position: { x: 100, y: 550 },
            data: {
              label: "Create Ticket",
              action: "create_support_ticket",
              isPreviewMode,
            },
          },
        ],
        initialEdges: [
          { id: "e1-2", source: "1", target: "2" },
          { id: "e2-3", source: "2", target: "3", sourceHandle: "a" },
          { id: "e2-4", source: "2", target: "4", sourceHandle: "b" },
          { id: "e3-5", source: "3", target: "5" },
        ],
      };
    } else if (agentId === "2") {
      return {
        initialNodes: [
          {
            id: "1",
            type: "conversation",
            position: { x: 250, y: 100 },
            data: {
              label: "Welcome Message",
              firstMessage:
                "Hi there! Are you interested in our products or need more information?",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "2",
            type: "condition",
            position: { x: 250, y: 250 },
            data: {
              label: "Interest Check",
              conditions: ["Product Info", "Pricing", "Other"],
              isPreviewMode,
            },
          },
          {
            id: "3",
            type: "conversation",
            position: { x: 100, y: 400 },
            data: {
              label: "Product Info",
              firstMessage: "Here are the details about our products...",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "4",
            type: "conversation",
            position: { x: 400, y: 400 },
            data: {
              label: "Pricing Info",
              firstMessage: "Let me share our pricing options with you.",
              prompt: "",
              isPreviewMode,
            },
          },
          {
            id: "5",
            type: "action",
            position: { x: 100, y: 550 },
            data: {
              label: "Send Brochure",
              action: "send_brochure",
              isPreviewMode,
            },
          },
        ],
        initialEdges: [
          { id: "e1-2", source: "1", target: "2" },
          { id: "e2-3", source: "2", target: "3", sourceHandle: "a" },
          { id: "e2-4", source: "2", target: "4", sourceHandle: "b" },
          { id: "e3-5", source: "3", target: "5" },
        ],
      };
    } else {
      return { initialNodes: [], initialEdges: [] };
    }
  }, [agentId, isPreviewMode]);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Reset nodes/edges when agentId changes
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useReactFlow();

  // Helper: Find nearest node to a position
  function getNearestNode(pos: { x: number; y: number }) {
    if (!nodes.length) return null;
    let minDist = Infinity;
    let nearest = null;
    for (const node of nodes) {
      const dx = node.position.x - pos.x;
      const dy = node.position.y - pos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < minDist) {
        minDist = dist;
        nearest = node;
      }
    }
    // Only connect if within 120px (tweak as needed)
    return minDist < 120 ? nearest : null;
  }

  // Handle drop from sidebar
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      let type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;
      // Map old types to 'conversation' if needed
      if (type === "message") type = "conversation";
      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      let position = { x: 0, y: 0 };
      if (
        bounds &&
        reactFlowInstance &&
        typeof reactFlowInstance.screenToFlowPosition === "function"
      ) {
        position = reactFlowInstance.screenToFlowPosition({
          x: event.clientX,
          y: event.clientY,
        });
      } else if (bounds) {
        position = {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        };
      }
      const id = (
        nodes.length +
        1 +
        Math.floor(Math.random() * 10000)
      ).toString();
      let data: any = {
        label: `${type[0].toUpperCase() + type.slice(1)} Node`,
        isPreviewMode,
      };
      if (type === "conversation") {
        data.firstMessage = "New message";
        data.prompt = "";
      }
      if (type === "condition") data.conditions = ["Option 1", "Option 2"];
      if (type === "action") data.action = "new_action";
      if (type === "data") {
        data.operation = "get";
        data.key = "";
        data.value = "";
        data.defaultValue = "";
        data.scope = "session";
        data.outputMapping = "";
      }
      if (type === "transfer") {
        data.transferType = "call";
        data.destinations = [];
        data.messages = [];
        data.conditions = [];
        data.blocking = false;
      }
      const newNode: Node = { id, type: type as string, position, data };
      setNodes((nds) => [...nds, newNode]);
      // Auto-connect to nearest node if close
      const nearest = getNearestNode(position);
      if (nearest) {
        setEdges((eds) => [
          ...eds,
          {
            id: `e${nearest.id}-${id}`,
            source: nearest.id,
            target: id,
          },
        ]);
      }
    },
    [reactFlowInstance, setNodes, setEdges, nodes, isPreviewMode]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // Handle connection between nodes (magnetic snap)
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges]
  );

  // Node click handler
  const onNodeClick = useCallback((event: any, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  // Update node data
  const handleNodeDataChange = (newData: any) => {
    setNodes((nds) =>
      nds.map((n) => (n.id === selectedNodeId ? { ...n, data: newData } : n))
    );
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || null;

  // Expose runFlow to parent via ref
  useImperativeHandle(ref, () => ({
    runFlow,
  }));

  function runFlow() {
    let currentNode: Node | null = nodes[0];
    let input: string = "";
    while (currentNode) {
      if (currentNode.type === "message") {
        alert(currentNode.data.message || currentNode.data.label);
        const nextEdge: Edge | undefined = edges.find(
          (e) => e.source === currentNode!.id
        );
        if (!nextEdge) break;
        const nextNode: Node | undefined = nodes.find(
          (n) => n.id === nextEdge.target
        );
        currentNode = nextNode ? nextNode : null;
      } else if (currentNode.type === "condition") {
        const conditions: string[] = Array.isArray(
          (currentNode.data as any).conditions
        )
          ? ((currentNode.data as any).conditions as string[])
          : [];
        input = prompt(`Choose: ${conditions.join(", ")}`) || "";
        const idx: number = conditions.findIndex(
          (cond: string) => cond === input
        );
        if (idx === -1) break;
        const nextEdge: Edge | undefined = edges.find(
          (e) =>
            e.source === currentNode!.id &&
            e.sourceHandle === String.fromCharCode(97 + idx)
        );
        if (!nextEdge) break;
        const nextNode: Node | undefined = nodes.find(
          (n) => n.id === nextEdge.target
        );
        currentNode = nextNode ? nextNode : null;
      } else {
        break;
      }
    }
  }

  return (
    <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
      <div className="absolute top-4 right-4 z-50 flex space-x-2">
        {/* Removed Export JSON and Run Flow buttons as per user request */}
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        snapToGrid={true}
        snapGrid={[16, 16]}
        connectionMode="loose"
        connectionRadius={50}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
      <Drawer
        open={!!selectedNode}
        onClose={() => setSelectedNodeId(null)}
        width="700px"
      >
        {selectedNode && (
          <NodePropertiesPanel
            node={selectedNode}
            onChange={handleNodeDataChange}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </Drawer>
    </div>
  );
});
