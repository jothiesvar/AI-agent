import React, { useState, useRef, useCallback } from "react";
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, addEdge, Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// Main Workflow Page
export default function Workflow() {
  const [showAddNodeModal, setShowAddNodeModal] = useState(false);
  // For demo: always one workflow, always active
  return (
    <div className="h-full w-full p-0 m-0">
      <section className="mt-1 mb-0 border rounded-lg shadow bg-white h-[600px] flex flex-col">
        <div className="flex-1 flex flex-col w-full h-full">
          <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between rounded-t-lg">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900 mr-4">Flow Builder</h1>
              <div className="relative">
                <input type="text" className="border border-gray-300 rounded-md py-1 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 w-48" readOnly value="Demo Workflow" />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-undo"><path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path></svg></button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-redo"><path d="M21 7v6h-6"></path><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"></path></svg></button>
              <div className="h-6 w-px bg-gray-300 mx-1"></div>
              <button className="px-3 py-1 text-sm rounded-md hover:bg-gray-100">Preview</button>
              <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play mr-1"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>Test Flow</button>
              <button className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-save mr-1"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path><path d="M7 3v4a1 1 0 0 0 1 1h7"></path></svg>Save</button>
            </div>
          </div>
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 h-full relative">
              <WorkflowFlowCanvas showAddNodeModal={showAddNodeModal} setShowAddNodeModal={setShowAddNodeModal} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- React Flow Canvas for Workflow Page ---
function WorkflowFlowCanvas({ showAddNodeModal, setShowAddNodeModal }: { showAddNodeModal: boolean; setShowAddNodeModal: React.Dispatch<React.SetStateAction<boolean>> }) {
  // Always start with a Conversation node as the entry point
  const initialNodes = [
    {
      id: '1',
      type: 'conversation',
      position: { x: 250, y: 120 },
      data: { label: 'Conversation', isStart: true, firstMessage: 'Hey there!', prompt: 'You are a helpful assistant' }
    }
  ];
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const selectedNode = nodes.find(n => n.id === selectedNodeId) || null;
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  // Drag and drop new nodes from modal
  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const nodeType = event.dataTransfer.getData('nodeType');
    if (!nodeType) return;
    const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
    const position = reactFlowBounds
      ? {
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        }
      : { x: 100, y: 100 };
    const id = `${nodeType}-${Date.now()}`;
    let label = '';
    if (nodeType === 'conversation') label = 'Conversation';
    if (nodeType === 'api') label = 'API Request';
    if (nodeType === 'transfer') label = 'Transfer Call';
    if (nodeType === 'end') label = 'End Call';
    if (nodeType === 'tool') label = 'Tool';
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: nodeType,
        position,
        data: {
          label,
          isStart: false,
          firstMessage: nodeType === 'conversation' ? 'Hey there!' : '',
          prompt: nodeType === 'conversation' ? 'You are a helpful assistant' : ''
        }
      }
    ]);
  };

  // Prevent deleting the start node
  const onNodesDelete = (deleted: any[]) => {
    if (deleted.some(n => n.id === '1')) {
      // Prevent deleting the start node
      setNodes(nds => nds);
    } else {
      setNodes(nds => nds.filter(n => !deleted.some(d => d.id === n.id)));
    }
  };

  // Handle connection between nodes (magnetic snap)
  const onConnect = useCallback((connection: Connection) => {
    setEdges((eds) => addEdge(connection, eds));
  }, [setEdges]);

  return (
    <div className="w-full h-full relative" ref={reactFlowWrapper}>
      {/* Add Node Button and Modal */}
      <div className="absolute top-6 left-6 z-50">
        <button
          className="rounded-lg text-white text-sm font-bold shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition border-none bg-blue-600 hover:bg-blue-700 px-4 py-2"
          title="Add Node"
          onClick={() => setShowAddNodeModal(true)}
        >
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256"><path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"></path></svg>
            Add a Node
          </span>
        </button>
        {/* Modal for adding nodes (drag to canvas) */}
        {showAddNodeModal && (
          <div className="absolute left-0 z-50 mt-2 w-80 rounded-xl bg-white shadow-2xl border border-gray-200 p-6" style={{ top: '110%' }}>
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-semibold text-gray-900">Add a Node</span>
              <button className="text-gray-400 hover:text-gray-700 text-xl" onClick={() => setShowAddNodeModal(false)} aria-label="Close">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3" draggable onDragStart={e => e.dataTransfer.setData('nodeType', 'conversation')} style={{ cursor: 'grab' }}>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#22c55e]/20"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg></span>
                <span className="flex-1 text-gray-900 font-medium">Conversation</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono">Ctrl + shift + C</span>
              </div>
              <div className="flex items-center gap-3" draggable onDragStart={e => e.dataTransfer.setData('nodeType', 'api')} style={{ cursor: 'grab' }}>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#2563eb]/20"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M2 12h20"/></svg></span>
                <span className="flex-1 text-gray-900 font-medium">API Request</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono">Ctrl + shift + A</span>
              </div>
              <div className="flex items-center gap-3" draggable onDragStart={e => e.dataTransfer.setData('nodeType', 'transfer')} style={{ cursor: 'grab' }}>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#22c55e]/20"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="7" rx="2"/><path d="M16 11V7a4 4 0 0 0-8 0v4"/></svg></span>
                <span className="flex-1 text-gray-900 font-medium">Transfer Call</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono">Ctrl + shift + F</span>
              </div>
              <div className="flex items-center gap-3" draggable onDragStart={e => e.dataTransfer.setData('nodeType', 'end')} style={{ cursor: 'grab' }}>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#ef4444]/20"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg></span>
                <span className="flex-1 text-gray-900 font-medium">End Call</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono">Ctrl + shift + E</span>
              </div>
              <div className="flex items-center gap-3" draggable onDragStart={e => e.dataTransfer.setData('nodeType', 'tool')} style={{ cursor: 'grab' }}>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#f59e42]/20"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/></svg></span>
                <span className="flex-1 text-gray-900 font-medium">Tool</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono">Ctrl + shift + O</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onDrop={onDrop}
        onDragOver={e => e.preventDefault()}
        onNodesDelete={onNodesDelete}
        fitView
        snapToGrid={true}
        snapGrid={[8, 8]}
        connectionLineStyle={{ stroke: '#888', strokeWidth: 2 }}
        connectionMode="loose"
        connectionRadius={50}
        elementsSelectable
        panOnDrag
        panOnScroll
        zoomOnScroll
        zoomOnPinch
        minZoom={0.3}
        maxZoom={2}
        style={{ background: '#fff' }}
      >
        <Background gap={8} size={0.5} color="#e5e7eb" />
        <Controls showInteractive={false} />
        <MiniMap nodeColor={n => n.type === 'conversation' ? '#22c55e' : '#2563eb'} nodeStrokeWidth={3} />
      </ReactFlow>
    </div>
  );
}

