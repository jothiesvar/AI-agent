import '@xyflow/react/dist/style.css';
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { MessageSquareIcon } from 'lucide-react';
interface MessageNodeData {
  label: string;
  message: string;
  isPreviewMode: boolean;
}
export function MessageNode({ data, isConnectable, ...props }: NodeProps) {
  const nodeData = data as unknown as MessageNodeData;
  return <div className="p-3 rounded-md border shadow-sm bg-white min-w-[200px] max-w-[250px]">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-blue-50 flex items-center justify-center text-blue-600 mr-2">
          <MessageSquareIcon size={14} />
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      <div className="p-2 bg-blue-50 rounded text-xs text-gray-700 mb-1">
        {nodeData.message}
      </div>
      {!nodeData.isPreviewMode && <div className="flex justify-end mt-2">
          <button className="text-xs text-blue-600 hover:text-blue-800">
            Edit
          </button>
        </div>}
      <Handle type="source" position={Position.Bottom} id="a" isConnectable={isConnectable} />
    </div>;
}