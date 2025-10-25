import React from "react";
import {
  MessageSquareIcon,
  GitBranchIcon,
  ZapIcon,
  DatabaseIcon,
  BrainIcon,
  PhoneIcon,
} from "lucide-react";
export function FlowSidebar() {
  const nodeTypes = [
    {
      type: "message",
      label: "Message",
      icon: <MessageSquareIcon size={18} />,
      description: "Send a message to the user",
    },
    {
      type: "condition",
      label: "Condition",
      icon: <GitBranchIcon size={18} />,
      description: "Branch based on conditions",
    },
    {
      type: "action",
      label: "Action",
      icon: <ZapIcon size={18} />,
      description: "Perform an action or API call",
    },
    {
      type: "data",
      label: "Data Store",
      icon: <DatabaseIcon size={18} />,
      description: "Store or retrieve data",
    },
    {
      type: "transfer",
      label: "Transfer",
      icon: <PhoneIcon size={18} />,
      description: "Transfer the call to a destination",
    },
  ];
  return (
    <div className="w-64 border-r border-gray-200 bg-white overflow-y-auto flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-medium text-gray-900 mb-1">Flow Elements</h3>
        <p className="text-xs text-gray-500">Drag elements onto the canvas</p>
      </div>
      <div className="p-4 space-y-3 flex-1">
        {nodeTypes.map((node) => (
          <div
            key={node.type}
            className="border border-gray-200 rounded-md p-3 bg-white hover:bg-gray-50 hover:border-gray-300 cursor-grab shadow-sm"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("application/reactflow", node.type);
              e.dataTransfer.effectAllowed = "move";
            }}
          >
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 mr-3">
                {node.icon}
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900">
                  {node.label}
                </h4>
                <p className="text-xs text-gray-500">{node.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <h3 className="font-medium text-gray-900 mb-2">Properties</h3>
        <p className="text-xs text-gray-500 mb-3">
          Select a node to edit its properties
        </p>
        <div className="p-4 border border-dashed border-gray-300 rounded-md bg-gray-100 flex items-center justify-center">
          <p className="text-sm text-gray-500">No node selected</p>
        </div>
      </div>
    </div>
  );
}
