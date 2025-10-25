import React from 'react';
import { Handle, NodeProps, Position } from '@xyflow/react';

type ConversationNodeData = {
  label?: string;
  isStart?: boolean;
  firstMessage?: string;
  prompt?: string;
  // Add other fields as needed
};

export function ConversationNode({ data, selected, isConnectable }: NodeProps<ConversationNodeData>) {
  return (
    <div className={`rounded-xl border-2 ${selected ? 'border-blue-500' : 'border-gray-200'} bg-white shadow p-4 min-w-[220px]`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#22c55e]/20">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
        </span>
        <span className="font-semibold text-gray-900 text-base">{data.label || 'Conversation'}</span>
        {data.isStart && <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Start</span>}
      </div>
      {data.firstMessage && (
        <div className="text-gray-700 text-sm mb-1"><b>First Message:</b> {data.firstMessage}</div>
      )}
      {data.prompt && (
        <div className="text-gray-700 text-xs mb-1"><b>Prompt:</b> {data.prompt}</div>
      )}
      {/* Add more fields as needed */}
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
}
