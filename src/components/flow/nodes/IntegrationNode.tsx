import '@xyflow/react/dist/style.css';
import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Link2Icon } from 'lucide-react';

interface IntegrationNodeData {
  label: string;
  integrationType?: string;
  action?: string;
  endpoint?: string;
  authType?: string;
  inputMapping?: string;
  outputMapping?: string;
  errorHandling?: string;
  isPreviewMode: boolean;
}

interface TransferNodeData {
  label: string;
  transferType?: string;
  destinations?: string[];
  messages?: string[];
  conditions?: string[];
  blocking?: boolean;
  isPreviewMode: boolean;
}

export function IntegrationNode({ data, isConnectable }: NodeProps) {
  const nodeData = data as unknown as TransferNodeData;
  return (
    <div className="p-3 rounded-md border shadow-sm bg-white min-w-[240px] max-w-[300px] relative">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} style={{ zIndex: 10 }} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-green-50 flex items-center justify-center text-green-600 mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256"><path d="M136,72a8,8,0,0,1,8-8h52.69L178.34,45.66a8,8,0,0,1,11.32-11.32l32,32a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32-11.32L196.69,80H144A8,8,0,0,1,136,72Zm78.36,94.46-47.11-21.11-.11-.06a16,16,0,0,0-15.18,1.4,8.12,8.12,0,0,0-.75.56L126.87,168c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L89.54,41.64a16,16,0,0,0-16.62-9.51A56.24,56.24,0,0,0,24,88c0,79.4,64.6,144,144,144a56.24,56.24,0,0,0,55.87-48.92A16,16,0,0,0,214.36,166.46Z"></path></svg>
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      <div className="p-2 bg-green-50 rounded text-xs text-gray-700 mb-1 space-y-1">
        <div><span className="font-semibold">Type:</span> {nodeData.transferType || 'call'}</div>
        <div><span className="font-semibold">Destinations:</span> {nodeData.destinations && nodeData.destinations.length > 0 ? nodeData.destinations.join(', ') : 'None'}</div>
        <div><span className="font-semibold">Messages:</span> {nodeData.messages && nodeData.messages.length > 0 ? nodeData.messages.join(', ') : 'None'}</div>
        <div><span className="font-semibold">Conditions:</span> {nodeData.conditions && nodeData.conditions.length > 0 ? nodeData.conditions.join(', ') : 'None'}</div>
        <div><span className="font-semibold">Blocking:</span> {nodeData.blocking ? 'Yes' : 'No'}</div>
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
