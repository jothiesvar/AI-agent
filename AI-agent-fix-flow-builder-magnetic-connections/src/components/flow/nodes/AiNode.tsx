import '@xyflow/react/dist/style.css';
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { BrainIcon } from 'lucide-react';


interface AiNodeData {
  label: string;
  model?: string;
  modelVersion?: string;
  prompt?: string;
  outputMapping?: string;
  temperature?: number;
  maxTokens?: number;
  errorHandling?: string;
  isPreviewMode: boolean;
}

export function AiNode({ data, isConnectable }: NodeProps) {
  const nodeData = data as unknown as AiNodeData;
  return (
    <div className="p-3 rounded-md border shadow-sm bg-white min-w-[240px] max-w-[300px] relative">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} style={{ zIndex: 10 }} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600 mr-2">
          <BrainIcon size={14} />
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      <div className="p-2 bg-indigo-50 rounded text-xs text-gray-700 mb-1 space-y-1">
        <div><span className="font-semibold">Model:</span> {nodeData.model || 'gpt'}{nodeData.modelVersion ? ` (${nodeData.modelVersion})` : ' (3.5)'}</div>
        {nodeData.prompt && (
          <div><span className="font-semibold">Prompt:</span> {nodeData.prompt}</div>
        )}
        {nodeData.outputMapping && (
          <div><span className="font-semibold">Output Mapping:</span> {nodeData.outputMapping}</div>
        )}
        {typeof nodeData.temperature !== 'undefined' && nodeData.temperature !== null && (
          <div><span className="font-semibold">Temperature:</span> {nodeData.temperature}</div>
        )}
        {typeof nodeData.maxTokens !== 'undefined' && nodeData.maxTokens !== null && (
          <div><span className="font-semibold">Max Tokens:</span> {nodeData.maxTokens}</div>
        )}
        {nodeData.errorHandling && (
          <div><span className="font-semibold">Error Handling:</span> {nodeData.errorHandling}</div>
        )}
      </div>
      {!nodeData.isPreviewMode && (
        <div className="flex justify-end mt-2">
          <button className="text-xs text-indigo-600 hover:text-indigo-800">
            Edit
          </button>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} id="a" isConnectable={isConnectable} style={{ zIndex: 10 }} />
    </div>
  );
}
