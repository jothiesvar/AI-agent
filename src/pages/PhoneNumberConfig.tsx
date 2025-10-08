import React, { useState } from 'react';
import { EditIcon, Trash2Icon } from 'lucide-react';

type NumberConfig = {
  phoneNumber: string;
  assignedTo: string;
  routingType: 'Direct' | 'IVR' | 'Forward' | 'Voicemail';
  destination: string;
  callRecording: 'On' | 'Off';
  callerId: string;
};

import { agents as AGENTS } from '../data/agents';
const AGENT_LIST = AGENTS.map(a => a.name);

const IVR_LIST = [
  'Main Menu',
  'Support Menu',
  'Sales Menu',
];

export function PhoneNumberConfig() {
  const [configs, setConfigs] = useState<NumberConfig[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<NumberConfig & { editIdx: number | null }>({
    phoneNumber: '',
    assignedTo: '',
    routingType: 'Direct',
    destination: '',
    callRecording: 'Off',
    callerId: '',
    editIdx: null,
  });
  const [agentSuggestions, setAgentSuggestions] = useState<string[]>([]);
  const [ivrSuggestions, setIvrSuggestions] = useState<string[]>(IVR_LIST);

  const openAddModal = () => {
    setModalData({ phoneNumber: '', assignedTo: '', routingType: 'Direct', destination: '', callRecording: 'Off', callerId: '', editIdx: null });
    setShowModal(true);
  };
  const openEditModal = (idx: number) => {
    setModalData({ ...configs[idx], editIdx: idx });
    setShowModal(true);
  };
  const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setModalData({ ...modalData, [name]: value });
    if (name === 'assignedTo') {
      if (value.length === 0) {
        setAgentSuggestions([]);
      } else {
        setAgentSuggestions(
          AGENT_LIST.filter(agent => agent.toLowerCase().includes(value.toLowerCase()))
        );
      }
    }
    if (name === 'routingType') {
      // Reset destination when routing type changes
      setModalData(prev => ({ ...prev, destination: '' }));
    }
    if (name === 'destination' && modalData.routingType === 'Direct') {
      // For Direct, show agent suggestions for destination
      if (value.length === 0) {
        setAgentSuggestions([]);
      } else {
        setAgentSuggestions(
          AGENT_LIST.filter(agent => agent.toLowerCase().includes(value.toLowerCase()))
        );
      }
    }
    if (name === 'destination' && modalData.routingType === 'IVR') {
      // For IVR, show IVR suggestions
      setIvrSuggestions(
        IVR_LIST.filter(ivr => ivr.toLowerCase().includes(value.toLowerCase()))
      );
    }
  };
  const handleAgentSelect = (agent: string, field: 'assignedTo' | 'destination') => {
    setModalData({ ...modalData, [field]: agent });
    setAgentSuggestions([]);
  };
  const handleIvrSelect = (ivr: string) => {
    setModalData({ ...modalData, destination: ivr });
    setIvrSuggestions([]);
  };
  const handleModalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { editIdx, ...rest } = modalData;
    if (editIdx !== null) {
      const updated = [...configs];
      updated[editIdx] = rest;
      setConfigs(updated);
    } else {
      setConfigs([...configs, rest]);
    }
    setShowModal(false);
  };
  const handleRemove = (idx: number) => {
    if (window.confirm('Remove this number config?')) {
  setConfigs(configs.filter((_: NumberConfig, i: number) => i !== idx));
    }
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Number Config</h2>
        <button onClick={openAddModal} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Add Config</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm">
              <th className="px-4 py-2 text-left">Phone Number</th>
              <th className="px-4 py-2 text-left">Assigned To</th>
              <th className="px-4 py-2 text-left">Routing Type</th>
              <th className="px-4 py-2 text-left">Destination</th>
              <th className="px-4 py-2 text-left">Call Recording</th>
              <th className="px-4 py-2 text-left">Caller ID</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {configs.length === 0 && (
              <tr><td colSpan={7} className="text-center text-gray-400 py-6">No number configs yet.</td></tr>
            )}
            {configs.map((cfg, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="px-4 py-2">{cfg.phoneNumber}</td>
                <td className="px-4 py-2">{cfg.assignedTo}</td>
                <td className="px-4 py-2">{cfg.routingType}</td>
                <td className="px-4 py-2">{cfg.destination}</td>
                <td className="px-4 py-2">{cfg.callRecording}</td>
                <td className="px-4 py-2">{cfg.callerId}</td>
                <td className="px-4 py-2 flex space-x-2">
                  <button onClick={() => openEditModal(idx)} className="text-indigo-600 hover:text-indigo-900" title="Edit"><EditIcon size={18} /></button>
                  <button onClick={() => handleRemove(idx)} className="text-red-500 hover:text-red-700" title="Remove"><Trash2Icon size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <form onSubmit={handleModalSubmit} className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-md">
            <button type="button" aria-label="Close" className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold focus:outline-none" onClick={() => setShowModal(false)}>&times;</button>
            <h2 className="text-lg font-bold mb-4 text-center">{modalData.editIdx !== null ? 'Edit Number Config' : 'Add Number Config'}</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input name="phoneNumber" value={modalData.phoneNumber} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" required />
            </div>
            <div className="mb-4 relative">
              <label className="block text-sm font-medium text-gray-700">Assigned To</label>
              <input
                name="assignedTo"
                value={modalData.assignedTo}
                onChange={handleModalChange}
                autoComplete="off"
                className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                required
              />
              {agentSuggestions.length > 0 && (
                <ul className="absolute z-10 left-0 right-0 bg-white border border-gray-300 rounded shadow mt-1 max-h-40 overflow-y-auto">
                  {agentSuggestions.map(agent => (
                    <li
                      key={agent}
                      className="px-4 py-2 cursor-pointer hover:bg-indigo-100"
                      onClick={() => handleAgentSelect(agent, 'assignedTo')}
                    >
                      {agent}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Routing Type</label>
              <select name="routingType" value={modalData.routingType} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm pr-10 pl-3" required>
                <option value="Direct">Direct</option>
                <option value="IVR">IVR</option>
                <option value="Forward">Forward</option>
                <option value="Voicemail">Voicemail</option>
              </select>
            </div>
            {/* Dynamic Destination Field */}
            <div className="mb-4 relative">
              <label className="block text-sm font-medium text-gray-700">Destination</label>
              {modalData.routingType === 'Direct' && (
                <>
                  <input
                    name="destination"
                    value={modalData.destination}
                    onChange={handleModalChange}
                    autoComplete="off"
                    className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    required
                  />
                  {agentSuggestions.length > 0 && (
                    <ul className="absolute z-10 left-0 right-0 bg-white border border-gray-300 rounded shadow mt-1 max-h-40 overflow-y-auto">
                      {agentSuggestions.map(agent => (
                        <li
                          key={agent}
                          className="px-4 py-2 cursor-pointer hover:bg-indigo-100"
                          onClick={() => handleAgentSelect(agent, 'destination')}
                        >
                          {agent}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
              {modalData.routingType === 'Forward' && (
                <input
                  name="destination"
                  value={modalData.destination}
                  onChange={handleModalChange}
                  className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  required
                  placeholder="Enter external number or SIP address"
                />
              )}
              {modalData.routingType === 'IVR' && (
                <>
                  <input
                    name="destination"
                    value={modalData.destination}
                    onChange={handleModalChange}
                    autoComplete="off"
                    className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    required
                  />
                  {ivrSuggestions.length > 0 && (
                    <ul className="absolute z-10 left-0 right-0 bg-white border border-gray-300 rounded shadow mt-1 max-h-40 overflow-y-auto">
                      {ivrSuggestions.map(ivr => (
                        <li
                          key={ivr}
                          className="px-4 py-2 cursor-pointer hover:bg-indigo-100"
                          onClick={() => handleIvrSelect(ivr)}
                        >
                          {ivr}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
              {modalData.routingType === 'Voicemail' && (
                <input
                  name="destination"
                  value="Voicemail"
                  disabled
                  className="mt-1 block w-full h-10 rounded-md border-2 border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed sm:text-sm p-2"
                />
              )}
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Call Recording</label>
              <select name="callRecording" value={modalData.callRecording} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm pr-10 pl-3" required>
                <option value="On">On</option>
                <option value="Off">Off</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Caller ID</label>
              <input name="callerId" value={modalData.callerId} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" required />
            </div>
            <div className="flex justify-end mt-2 space-x-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">{modalData.editIdx !== null ? 'Update' : 'Add'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
