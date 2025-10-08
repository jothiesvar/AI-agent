import '@xyflow/react/dist/style.css';
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { DatabaseIcon } from 'lucide-react';

interface DataNodeData {
  label: string;
  operation?: 'set' | 'get' | 'delete';
  key?: string;
  value?: string;
  defaultValue?: string;
  scope?: 'session' | 'user' | 'global';
  outputMapping?: string;
  isPreviewMode: boolean;
}

export function DataNode({ data, isConnectable }: NodeProps) {
  const nodeData = data as unknown as DataNodeData;
  return (
    <div className="p-3 rounded-md border shadow-sm bg-white min-w-[240px] max-w-[300px] relative">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} style={{ zIndex: 10 }} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-green-50 flex items-center justify-center text-green-600 mr-2">
          <DatabaseIcon size={14} />
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      <div className="p-2 bg-green-50 rounded text-xs text-gray-700 mb-1">
        <div><span className="font-semibold">Operation:</span> {nodeData.operation || 'get'}</div>
        <div><span className="font-semibold">Key:</span> {nodeData.key || ''}</div>
        {nodeData.operation === 'set' && nodeData.value && (
          <div><span className="font-semibold">Value:</span> {nodeData.value}</div>
        )}
        {nodeData.operation === 'get' && nodeData.defaultValue && (
          <div><span className="font-semibold">Default:</span> {nodeData.defaultValue}</div>
        )}
        {nodeData.scope && (
          <div><span className="font-semibold">Scope:</span> {nodeData.scope}</div>
        )}
        {nodeData.outputMapping && (
          <div><span className="font-semibold">Output Mapping:</span> {nodeData.outputMapping}</div>
        )}
      </div>
      {!nodeData.isPreviewMode && (
        <div className="flex justify-end mt-2">
          <button className="text-xs text-green-600 hover:text-green-800">
            Edit
          </button>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} id="a" isConnectable={isConnectable} style={{ zIndex: 10 }} />
    </div>
  );
}
