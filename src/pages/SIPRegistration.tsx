
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SIPRegistration() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'free' | 'byo'>('free');

  // Free Number form state
  const [freeNumber, setFreeNumber] = useState('');
  const [freeLabel, setFreeLabel] = useState('');
  const [freeSuccess, setFreeSuccess] = useState('');

  // BYO SIP Trunk form state
  const [byoNumber, setByoNumber] = useState('');
  const [byoTrunk, setByoTrunk] = useState('');
  const [byoLabel, setByoLabel] = useState('');
  const [byoSuccess, setByoSuccess] = useState('');

  // Handlers
  const handleFreeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFreeSuccess('Free number registered successfully!');
    setTimeout(() => setFreeSuccess(''), 2500);
    setFreeNumber('');
    setFreeLabel('');
  };
  const handleByoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (byoTrunk === 'create') {
      navigate('/integrations');
      return;
    }
    setByoSuccess('BYO SIP Trunk number registered successfully!');
    setTimeout(() => setByoSuccess(''), 2500);
    setByoNumber('');
    setByoTrunk('');
    setByoLabel('');
  };

  return (
    <div className="flex w-full max-w-3xl mx-auto mt-8 bg-white rounded-lg shadow-lg min-h-[400px]">
      {/* Sidebar */}
      <div className="w-1/3 border-r bg-gray-50 rounded-l-lg flex flex-col py-8 px-4">
        <h2 className="text-lg font-semibold mb-6">SIP Registration</h2>
        <nav className="flex flex-col gap-2">
          <button
            className={`text-left px-4 py-2 rounded font-medium transition-colors ${selectedTab === 'free' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100 text-gray-700'}`}
            onClick={() => setSelectedTab('free')}
          >
            Free Number
          </button>
          <button
            className={`text-left px-4 py-2 rounded font-medium transition-colors ${selectedTab === 'byo' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100 text-gray-700'}`}
            onClick={() => setSelectedTab('byo')}
          >
            BYO SIP Trunk Number
          </button>
        </nav>
      </div>
      {/* Main Content */}
      <div className="flex-1 p-8">
        {selectedTab === 'free' ? (
          <div>
            <h3 className="text-xl font-semibold mb-4">Get a Free Number</h3>
            <form className="space-y-6 max-w-md" onSubmit={handleFreeSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phoneNumber"
                  placeholder="e.g. +12065550123"
                  className="w-full h-11 px-3 border-2 border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500 text-base"
                  required
                  value={freeNumber}
                  onChange={e => setFreeNumber(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
                <input
                  type="text"
                  name="label"
                  placeholder="e.g. Main Line"
                  className="w-full h-11 px-3 border-2 border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500 text-base"
                  required
                  value={freeLabel}
                  onChange={e => setFreeLabel(e.target.value)}
                />
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition-colors"
                >
                  Get Free Number
                </button>
                {freeSuccess && (
                  <div className="mt-3 text-green-600 text-sm text-center font-medium">{freeSuccess}</div>
                )}
              </div>
            </form>
          </div>
        ) : (
          <div>
            <h3 className="text-xl font-semibold mb-4">Register BYO SIP Trunk Number</h3>
            <form className="space-y-6 max-w-md" onSubmit={handleByoSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phoneNumber"
                  placeholder="e.g. 100200300 or +12065550123"
                  className="w-full h-11 px-3 border-2 border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500 text-base"
                  required
                  value={byoNumber}
                  onChange={e => setByoNumber(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">Can be E.164 or non-E.164 (e.g. extension, short code)</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SIP Trunk Credential</label>
                <select
                  name="sipTrunk"
                  className="w-full h-11 px-3 border-2 border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500 text-base"
                  required
                  value={byoTrunk}
                  onChange={e => {
                    if (e.target.value === 'create') {
                      setByoTrunk('create');
                      navigate('/integrations');
                    } else {
                      setByoTrunk(e.target.value);
                    }
                  }}
                >
                  <option value="">Select SIP Trunk</option>
                  <option value="trunk1">Main Office Trunk</option>
                  <option value="trunk2">Backup Trunk</option>
                  <option value="create">Create SIP Trunk</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
                <input
                  type="text"
                  name="label"
                  placeholder="e.g. Sales Line"
                  className="w-full h-11 px-3 border-2 border-gray-300 rounded-md focus:border-indigo-500 focus:ring-indigo-500 text-base"
                  required
                  value={byoLabel}
                  onChange={e => setByoLabel(e.target.value)}
                />
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition-colors"
                >
                  Register Number
                </button>
                {byoSuccess && (
                  <div className="mt-3 text-green-600 text-sm text-center font-medium">{byoSuccess}</div>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
