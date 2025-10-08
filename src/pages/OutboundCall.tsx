import React, { useState } from 'react';

interface CallLog {
  id: number;
  to: string;
  status: string;
  time: string;
}


export function OutboundCall() {
  const [to, setTo] = useState('');
  const [calling, setCalling] = useState(false);
  const [callStatus, setCallStatus] = useState<'idle'|'dialing'|'in-progress'|'completed'>('idle');
  const [logs, setLogs] = useState<CallLog[]>([]);

  // Consult/warm transfer state
  const [showConsult, setShowConsult] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState('');

  // Secondary call state
  const [secondaryCalling, setSecondaryCalling] = useState(false);
  const [secondaryStatus, setSecondaryStatus] = useState<'idle'|'dialing'|'in-progress'|'merged'|'failed'>('idle');

  // Mock available agents
  const availableAgents = [
    { id: 'onboarding', name: 'Onboarding Agent' },
    { id: 'support', name: 'Support Agent' },
    { id: 'manager', name: 'Manager' },
  ];

  const handleCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!to) return;
    setCalling(true);
    setCallStatus('dialing');
    setTimeout(() => {
      setCallStatus('in-progress');
      setCalling(false);
    }, 1500);
  };

  const handleCompleteCall = () => {
    setCallStatus('completed');
    setLogs([
      {
        id: Date.now(),
        to,
        status: 'Completed',
        time: new Date().toLocaleTimeString(),
      },
      ...logs,
    ]);
    setTo('');
    setTimeout(() => setCallStatus('idle'), 2000);
  };

  // Initiate secondary outbound call (consult/warm transfer)
  const handleSecondaryCall = () => {
    if (!selectedAgent) return;
    setSecondaryCalling(true);
    setSecondaryStatus('dialing');
    setTimeout(() => {
      setSecondaryStatus('in-progress');
      setSecondaryCalling(false);
    }, 1200);
  };

  // Merge/transfer secondary call into main call
  const handleMergeCall = () => {
    setSecondaryStatus('merged');
    setTimeout(() => setSecondaryStatus('idle'), 2000);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-2 border border-gray-100">
        <h1 className="text-2xl font-bold mb-1 text-indigo-700 flex items-center gap-2">
          <span>Outbound Call</span>
          {callStatus === 'in-progress' && <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Active</span>}
          {callStatus === 'dialing' && <span className="inline-block bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">Dialing</span>}
          {callStatus === 'completed' && <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Completed</span>}
        </h1>
        <p className="text-gray-500 mb-2">Direct calls via SIP from the platform. Initiate and track outbound calls.</p>
        <form onSubmit={handleCall} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200"
              placeholder="Enter phone number"
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={calling}
              required
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-indigo-700 disabled:opacity-50"
            disabled={calling || !to}
          >
            {calling ? 'Calling...' : 'Call'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-indigo-700 flex items-center gap-2">
          Call Status
          {callStatus === 'in-progress' && <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Active</span>}
          {callStatus === 'dialing' && <span className="inline-block bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">Dialing</span>}
          {callStatus === 'completed' && <span className="inline-block bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Completed</span>}
        </h2>
        <div className="min-h-[48px] flex flex-col gap-2">
          {callStatus === 'idle' && <span className="text-gray-400">No active call.</span>}
          {callStatus === 'dialing' && <span className="text-yellow-600 font-medium">Dialing...</span>}
          {callStatus === 'in-progress' && (
            <>
              <span className="text-blue-600 font-medium">Call in progress...</span>
              <button
                className="mt-2 px-4 py-1 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 w-max border border-indigo-100"
                onClick={() => setShowConsult(v => !v)}
              >
                {showConsult ? 'Hide Consult/Transfer' : 'Consult/Transfer to Another Agent'}
              </button>
              {showConsult && (
                <div className="mt-3 flex flex-col gap-2 bg-indigo-50 rounded-lg p-4 border border-indigo-100">
                  <label className="block text-sm font-medium">Select Agent</label>
                  <select
                    className="border rounded-lg px-3 py-2"
                    value={selectedAgent}
                    onChange={e => setSelectedAgent(e.target.value)}
                  >
                    <option value="">Choose agent...</option>
                    {availableAgents.map(agent => (
                      <option key={agent.id} value={agent.id}>{agent.name}</option>
                    ))}
                  </select>
                  <button
                    className="bg-green-600 text-white px-4 py-1 rounded-lg font-semibold shadow hover:bg-green-700 disabled:opacity-50"
                    onClick={handleSecondaryCall}
                    disabled={!selectedAgent || secondaryCalling || secondaryStatus === 'in-progress'}
                  >
                    {secondaryCalling ? 'Calling...' : secondaryStatus === 'in-progress' ? 'On Call' : 'Call Agent'}
                  </button>
                  {secondaryStatus === 'dialing' && <span className="text-yellow-600">Dialing agent...</span>}
                  {secondaryStatus === 'in-progress' && (
                    <>
                      <span className="text-blue-600">Agent on call.</span>
                      <button
                        className="ml-2 bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700"
                        onClick={handleMergeCall}
                      >
                        Merge/Transfer to Main Call
                      </button>
                    </>
                  )}
                  {secondaryStatus === 'merged' && <span className="text-green-600">Agent merged into main call!</span>}
                  {secondaryStatus === 'failed' && <span className="text-red-600">Failed to connect agent.</span>}
                </div>
              )}
              <button
                className="mt-4 px-4 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 w-max border border-gray-200"
                onClick={handleCompleteCall}
              >
                Complete Call
              </button>
            </>
          )}
          {callStatus === 'completed' && <span className="text-green-600 font-medium">Call completed!</span>}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-indigo-700">Call Logs</h2>
        {logs.length === 0 ? (
          <p className="text-gray-400">No calls made yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-1">To</th>
                  <th className="py-1">Status</th>
                  <th className="py-1">Time</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id} className="border-b last:border-0">
                    <td className="py-1">{log.to}</td>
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
