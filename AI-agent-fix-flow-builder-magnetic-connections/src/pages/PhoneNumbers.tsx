import React, { useState } from 'react';
import { EditIcon, Trash2Icon } from 'lucide-react';

const AGENTS = [
  { value: '1', label: 'Customer Support Agent' },
  { value: '2', label: 'Sales Assistant' },
  { value: '3', label: 'Onboarding Guide' },
];

export function PhoneNumbers() {
  const [numbers, setNumbers] = useState([
    // Example data
    // { number: '+1234567890', type: 'Inbound', assignedTo: '1', sip: 'sip.example.com', status: 'Active' }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({ number: '', type: 'Inbound', assignedTo: '', sip: '', status: 'Active', editIdx: null });

  const openAddModal = () => {
    setModalData({ number: '', type: 'Inbound', assignedTo: '', sip: '', status: 'Active', editIdx: null });
    setShowModal(true);
  };
  const openEditModal = (idx) => {
    const n = numbers[idx];
    setModalData({ ...n, editIdx: idx });
    setShowModal(true);
  };
  const handleModalChange = (e) => {
    setModalData({ ...modalData, [e.target.name]: e.target.value });
  };
  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (modalData.editIdx !== null) {
      // Edit
      const updated = [...numbers];
      updated[modalData.editIdx] = { ...modalData, editIdx: undefined };
      setNumbers(updated);
    } else {
      // Add
      setNumbers([...numbers, { ...modalData, status: 'Active' }]);
    }
    setShowModal(false);
  };
  const handleRelease = (idx) => {
    if (window.confirm('Are you sure you want to release this number?')) {
      setNumbers(numbers.filter((_, i) => i !== idx));
    }
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Phone Numbers</h2>
        <button onClick={openAddModal} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Add Number</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm">
              <th className="px-4 py-2 text-left">Number</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Assigned To</th>
              <th className="px-4 py-2 text-left">SIP</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {numbers.length === 0 && (
              <tr><td colSpan={6} className="text-center text-gray-400 py-6">No numbers added yet.</td></tr>
            )}
            {numbers.map((n, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="px-4 py-2">{n.number}</td>
                <td className="px-4 py-2">{n.type}</td>
                <td className="px-4 py-2">{AGENTS.find(a => a.value === n.assignedTo)?.label || '-'}</td>
                <td className="px-4 py-2">{n.sip}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${n.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>{n.status}</span>
                </td>
                <td className="px-4 py-2 flex space-x-2">
                  <button onClick={() => openEditModal(idx)} className="text-indigo-600 hover:text-indigo-900" title="Edit"><EditIcon size={18} /></button>
                  <button onClick={() => handleRelease(idx)} className="text-red-500 hover:text-red-700" title="Release"><Trash2Icon size={18} /></button>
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
            <h2 className="text-lg font-bold mb-4 text-center">{modalData.editIdx !== null ? 'Edit Number' : 'Add Number'}</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Number</label>
              <input name="number" value={modalData.number} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Type</label>
              <select name="type" value={modalData.type} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm pr-10 pl-3" required>
                <option value="Inbound">Inbound</option>
                <option value="Outbound">Outbound</option>
                <option value="Both">Both</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Assigned To</label>
              <select name="assignedTo" value={modalData.assignedTo} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm pr-10 pl-3" required>
                <option value="">Select Agent</option>
                {AGENTS.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">SIP</label>
              <input name="sip" value={modalData.sip} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" placeholder="SIP address or trunk (e.g. sip.example.com)" required />
            </div>
            {modalData.editIdx !== null && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select name="status" value={modalData.status} onChange={handleModalChange} className="mt-1 block w-full h-10 rounded-md border-2 border-gray-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm pr-10 pl-3" required>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            )}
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
