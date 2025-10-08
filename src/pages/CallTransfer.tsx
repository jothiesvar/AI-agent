import React, { useState } from 'react';

interface TransferLog {
  id: number;
  to: string;
  type: 'warm' | 'cold';
  status: string;
  time: string;
}

export function CallTransfer() {
  const [to, setTo] = useState('');
  const [transferType, setTransferType] = useState<'warm'|'cold'>('warm');
  const [transferring, setTransferring] = useState(false);
  const [transferStatus, setTransferStatus] = useState<'idle'|'consulting'|'transferring'|'completed'|'failed'>('idle');
  const [logs, setLogs] = useState<TransferLog[]>([]);

  // Mock available agents
  const availableAgents = [
    { id: 'onboarding', name: 'Onboarding Agent', number: '+1-555-123-4567' },
    { id: 'support', name: 'Support Agent', number: '+1-555-987-6543' },
    { id: 'manager', name: 'Manager', number: '+1-555-222-3333' },
  ];

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!to) return;
    setTransferring(true);
    setTransferStatus(transferType === 'warm' ? 'consulting' : 'transferring');
    setTimeout(() => {
      setTransferStatus('completed');
      setTransferring(false);
      setLogs([
        {
          id: Date.now(),
          to,
          type: transferType,
          status: 'Completed',
          time: new Date().toLocaleTimeString(),
        },
        ...logs,
      ]);
      setTo('');
      setTimeout(() => setTransferStatus('idle'), 2000);
    }, transferType === 'warm' ? 2500 : 1200);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-2 border border-gray-100">
        <h1 className="text-2xl font-bold mb-1 text-indigo-700 flex items-center gap-2">
          <span>Call Transfer</span>
          {transferStatus === 'consulting' && <span className="inline-block bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">Consulting</span>}
          {transferStatus === 'transferring' && <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Transferring</span>}
          {transferStatus === 'completed' && <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Completed</span>}
        </h1>
        <p className="text-gray-500 mb-2">Transfer ongoing calls to a specified agent or number. Choose warm (consult) or cold (blind) transfer.</p>
        <form onSubmit={handleTransfer} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Select Agent/Number</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={transferring}
              required
            >
              <option value="">Choose agent...</option>
              {availableAgents.map(agent => (
                <option key={agent.id} value={agent.number}>{agent.name} ({agent.number})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Transfer Type</label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              value={transferType}
              onChange={e => setTransferType(e.target.value as 'warm'|'cold')}
              disabled={transferring}
            >
              <option value="warm">Warm (Consult)</option>
              <option value="cold">Cold (Blind)</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-indigo-700 disabled:opacity-50"
            disabled={transferring || !to}
          >
            {transferring ? (transferType === 'warm' ? 'Consulting...' : 'Transferring...') : 'Transfer'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-indigo-700 flex items-center gap-2">
          Transfer Status
          {transferStatus === 'consulting' && <span className="inline-block bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">Consulting</span>}
          {transferStatus === 'transferring' && <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Transferring</span>}
          {transferStatus === 'completed' && <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Completed</span>}
        </h2>
        <div className="min-h-[48px] flex items-center">
          {transferStatus === 'idle' && <span className="text-gray-400">No transfer in progress.</span>}
          {transferStatus === 'consulting' && <span className="text-yellow-600 font-medium">Consulting with agent before transfer...</span>}
          {transferStatus === 'transferring' && <span className="text-blue-600 font-medium">Transferring call...</span>}
          {transferStatus === 'completed' && <span className="text-green-600 font-medium">Call transferred!</span>}
          {transferStatus === 'failed' && <span className="text-red-600 font-medium">Transfer failed.</span>}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-indigo-700">Transfer Logs</h2>
        {logs.length === 0 ? (
          <p className="text-gray-400">No transfers yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-1">To</th>
                  <th className="py-1">Type</th>
                  <th className="py-1">Status</th>
                  <th className="py-1">Time</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id} className="border-b last:border-0">
                    <td className="py-1">{log.to}</td>
                    <td className="py-1 capitalize">{log.type}</td>
                    <td className="py-1">{log.status}</td>
                    <td className="py-1">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
