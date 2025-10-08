import '@xyflow/react/dist/style.css';
import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { ZapIcon } from 'lucide-react';

interface ActionNodeData {
  label: string;
  action: string;
  actionType?: string;
  params?: Record<string, string>;
  condition?: string;
  outputMapping?: string;
  isPreviewMode: boolean;
  onChange?: (data: Partial<ActionNodeData>) => void;
}
export function ActionNode({ data, isConnectable, ...props }: NodeProps) {
  const nodeData = data as unknown as ActionNodeData;
  const [editing, setEditing] = useState(false);
  const [actionType, setActionType] = useState(nodeData.actionType || 'send_message');
  const [params, setParams] = useState(nodeData.params || { message: '', url: '', payload: '', recordId: '' });
  const [condition, setCondition] = useState(nodeData.condition || '');
  const [outputMapping, setOutputMapping] = useState(nodeData.outputMapping || '');

  const actionTypes = [
    { value: 'send_message', label: 'Send Message' },
    { value: 'call_api', label: 'Call API' },
    { value: 'update_record', label: 'Update Record' },
  ];

  const handleSave = () => {
    setEditing(false);
    if (nodeData.onChange) {
      nodeData.onChange({ actionType, params, condition, outputMapping });
    }
  };

  const handleParamChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams({ ...params, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-3 rounded-md border shadow-sm bg-white min-w-[240px] max-w-[300px]">
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <div className="flex items-center mb-2">
        <div className="w-6 h-6 rounded-md bg-purple-50 flex items-center justify-center text-purple-600 mr-2">
          <ZapIcon size={14} />
        </div>
        <div className="text-sm font-medium text-gray-900 truncate">
          {nodeData.label}
        </div>
      </div>
      {editing ? (
        <div className="space-y-2">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Action Type</label>
            <select
              className="w-full rounded border-gray-300 text-xs p-1"
              value={actionType}
              onChange={e => setActionType(e.target.value)}
            >
              {actionTypes.map(a => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </div>
          {actionType === 'send_message' && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Message</label>
              <input
                name="message"
                value={params.message || ''}
                onChange={handleParamChange}
                className="w-full rounded border-gray-300 text-xs p-1"
                placeholder="Enter message text"
              />
            </div>
          )}
          {actionType === 'call_api' && (
            <>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">API URL</label>
                <input
                  name="url"
                  value={params.url || ''}
                  onChange={handleParamChange}
                  className="w-full rounded border-gray-300 text-xs p-1"
                  placeholder="https://api.example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Payload</label>
                <input
                  name="payload"
                  value={params.payload || ''}
                  onChange={handleParamChange}
                  className="w-full rounded border-gray-300 text-xs p-1"
                  placeholder="{ }"
                />
              </div>
            </>
          )}
          {actionType === 'update_record' && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Record ID</label>
              <input
                name="recordId"
                value={params.recordId || ''}
                onChange={handleParamChange}
                className="w-full rounded border-gray-300 text-xs p-1"
                placeholder="Enter record ID"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Condition/Trigger (optional)</label>
            <input
              name="condition"
              value={condition}
              onChange={e => setCondition(e.target.value)}
              className="w-full rounded border-gray-300 text-xs p-1"
              placeholder="e.g. if user input = 'yes'"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Output Mapping (optional)</label>
            <input
              name="outputMapping"
              value={outputMapping}
              onChange={e => setOutputMapping(e.target.value)}
              className="w-full rounded border-gray-300 text-xs p-1"
              placeholder="e.g. result -> next step"
            />
          </div>
          <div className="flex justify-end space-x-2 mt-2">
            <button className="text-xs px-2 py-1 rounded bg-gray-200" onClick={() => setEditing(false)} type="button">Cancel</button>
            <button className="text-xs px-2 py-1 rounded bg-purple-600 text-white" onClick={handleSave} type="button">Save</button>
          </div>
        </div>
      ) : (
        <>
          <div className="p-2 bg-purple-50 rounded text-xs text-gray-700 mb-1">
            <div><span className="font-semibold">Type:</span> {actionTypes.find(a => a.value === (nodeData.actionType || 'send_message'))?.label}</div>
            {nodeData.actionType === 'send_message' && nodeData.params?.message && (
              <div><span className="font-semibold">Message:</span> {nodeData.params.message}</div>
            )}
            {nodeData.actionType === 'call_api' && nodeData.params?.url && (
              <div><span className="font-semibold">API:</span> {nodeData.params.url}</div>
            )}
            {nodeData.actionType === 'update_record' && nodeData.params?.recordId && (
              <div><span className="font-semibold">Record ID:</span> {nodeData.params.recordId}</div>
            )}
            {nodeData.condition && (
              <div><span className="font-semibold">Condition:</span> {nodeData.condition}</div>
            )}
            {nodeData.outputMapping && (
              <div><span className="font-semibold">Output Mapping:</span> {nodeData.outputMapping}</div>
            )}
          </div>
          {!nodeData.isPreviewMode && (
            <div className="flex justify-end mt-2">
              <button className="text-xs text-purple-600 hover:text-purple-800" onClick={() => setEditing(true)} type="button">
                Edit
              </button>
            </div>
          )}
        </>
      )}
      <Handle type="source" position={Position.Bottom} id="a" isConnectable={isConnectable} />
    </div>
  );
}