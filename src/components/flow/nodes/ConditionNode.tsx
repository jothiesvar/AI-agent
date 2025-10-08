import '@xyflow/react/dist/style.css';
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { GitBranchIcon } from 'lucide-react';
interface ConditionNodeData {
  label: string;
  conditions: string[];
  isPreviewMode: boolean;
}
export function ConditionNode({ data, isConnectable, ...props }: NodeProps) {
  const nodeData = data as unknown as ConditionNodeData;
  return <div className="p-3 rounded-md border shadow-sm bg-white min-w-[200px] max-w-[250px]">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-amber-50 flex items-center justify-center text-amber-600 mr-2">
          <GitBranchIcon size={14} />
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      <div className="space-y-1 mb-1">
        {nodeData.conditions.map((condition: string, index: number) => <div key={index} className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-amber-400 mr-2"></div>
            <span className="text-xs text-gray-700">{condition}</span>
            <Handle type="source" position={Position.Bottom} id={String.fromCharCode(97 + index)} // a, b, c, ...
        style={{
          left: 20 + index * 40
        }} isConnectable={isConnectable} />
          </div>)}
      </div>
      {!nodeData.isPreviewMode && <div className="flex justify-end mt-2">
          <button className="text-xs text-amber-600 hover:text-amber-800">
            Edit
          </button>
        </div>}
    </div>;
}