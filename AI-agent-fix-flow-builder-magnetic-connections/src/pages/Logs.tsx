import React, { useState } from 'react';
export function Logs() {
  // Demo logs
  const [logs] = useState([
    {
      id: 'CALL001',
      assistant: 'Support Bot',
      assistantPhone: '+12065550123',
      customerPhone: '+12065550100',
      type: 'Inbound',
      endedReason: 'Completed',
      success: 'Yes',
      startTime: '2025-09-16 10:00',
      duration: '3m 12s',
      cost: '$0.12',
    },
    {
      id: 'CALL002',
      assistant: 'Sales Bot',
      assistantPhone: '+12065550124',
      customerPhone: '+12065550101',
      type: 'Outbound',
      endedReason: 'No Answer',
      success: 'No',
      startTime: '2025-09-16 11:15',
      duration: '0m 00s',
      cost: '$0.00',
    },
    {
      id: 'CALL003',
      assistant: 'FAQ Bot',
      assistantPhone: '+12065550125',
      customerPhone: '+12065550102',
      type: 'Inbound',
      endedReason: 'Completed',
      success: 'Yes',
      startTime: '2025-09-15 16:40',
      duration: '5m 22s',
      cost: '$0.20',
    },
  ]);
  const [message, setMessage] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string[]>(['All Calls']);
  const [showDateModal, setShowDateModal] = useState(false);
  const [dateRange, setDateRange] = useState<{from: string, to: string}>({from: '', to: ''});
  const [showCostModal, setShowCostModal] = useState(false);
  const [costRange, setCostRange] = useState<{min: string, max: string}>({min: '', max: ''});
  const [showCallTypeModal, setShowCallTypeModal] = useState(false);
  const [callType, setCallType] = useState<string>('');
  const [showAssistantModal, setShowAssistantModal] = useState(false);
  const [assistantSearch, setAssistantSearch] = useState('');
  const [selectedAssistant, setSelectedAssistant] = useState<string>('');
  const [showTransientAssistantModal, setShowTransientAssistantModal] = useState(false);
  const [transientAssistantSearch, setTransientAssistantSearch] = useState('');
  const [selectedTransientAssistant, setSelectedTransientAssistant] = useState<string>('');
  const [showAssistantPhoneModal, setShowAssistantPhoneModal] = useState(false);
  const [assistantPhoneSearch, setAssistantPhoneSearch] = useState('');
  const [showCustomerPhoneModal, setShowCustomerPhoneModal] = useState(false);
  const [customerPhoneSearch, setCustomerPhoneSearch] = useState('');
  const [showCallIdModal, setShowCallIdModal] = useState(false);
  const [callIdSearch, setCallIdSearch] = useState('');
  const [showSuccessEvalModal, setShowSuccessEvalModal] = useState(false);
  const [successEval, setSuccessEval] = useState('');
  const [showEndedReasonModal, setShowEndedReasonModal] = useState(false);
  const [endedReasonSearch, setEndedReasonSearch] = useState('');
  const [showMetadataModal, setShowMetadataModal] = useState(false);
  const [metadataKey, setMetadataKey] = useState('');
  const [metadataValue, setMetadataValue] = useState('');

  const agentList = ['Support Bot', 'Sales Bot', 'FAQ Bot', 'Onboarding Bot', 'Custom Agent']; // Example agent names
  const transientAgentList = ['Support Bot', 'Sales Bot', 'FAQ Bot', 'Onboarding Bot', 'Custom Agent']; // Example list
  // const assistantPhoneList = [
  //   '+12065550123',
  //   '+12065550124',
  //   '+12065550125',
  //   '+12065550126',
  // ]; // Example phone numbers

  // Button handlers
  const handleRefresh = () => {
    setMessage('Logs refreshed!');
    setTimeout(() => setMessage(''), 1500);
  };
  const handleExport = () => {
    setMessage('Exported as CSV!');
    setTimeout(() => setMessage(''), 1500);
  };
  const handleFilter = (filter: string) => {
    if (filter === 'Date and Time') {
      setShowDateModal(true);
      return;
    }
    if (filter === 'Cost') {
      setShowCostModal(true);
      return;
    }
    if (filter === 'Call Type') {
      setShowCallTypeModal(true);
      return;
    }
    if (filter === 'Assistant') {
      setShowAssistantModal(true);
      return;
    }
    if (filter === 'Transient Assistant Name') {
      setShowTransientAssistantModal(true);
      return;
    }
    if (filter === 'Assistant Phone Number') {
      setShowAssistantPhoneModal(true);
      return;
    }
    if (filter === 'Customer Phone Number') {
      setShowCustomerPhoneModal(true);
      return;
    }
    if (filter === 'Call ID') {
      setShowCallIdModal(true);
      return;
    }
    if (filter === 'Success Evaluation') {
      setShowSuccessEvalModal(true);
      return;
    }
    if (filter === 'Ended Reason') {
      setShowEndedReasonModal(true);
      return;
    }
    if (filter === 'Metadata') {
      setShowMetadataModal(true);
      return;
    }
    setSelectedFilter(prev => {
      if (prev.includes(filter)) {
        // Remove filter
        return prev.filter(f => f !== filter);
      } else {
        // Add filter
        // Remove 'All Calls' if another filter is selected
        if (filter !== 'All Calls') {
          return prev.filter(f => f !== 'All Calls').concat(filter);
        } else {
          // If 'All Calls' is selected, clear all others
          return ['All Calls'];
        }
      }
    });
    setMessage(`Filter toggled: ${filter}`);
    setTimeout(() => setMessage(''), 1500);
  };
  const handleClearFilters = () => {
    setSelectedFilter(['All Calls']);
    setMessage('All filters cleared');
    setTimeout(() => setMessage(''), 1500);
  };
  const [activeCategory, setActiveCategory] = useState('All Calls');
  const handleCategory = (category: string) => {
    setActiveCategory(category);
    setSelectedFilter([category]); // Only this category is active
    setMessage('');
  };

  return (
    <div>
      <div className="p-6">
        <div className="flex items-center mb-2">
          <span className="text-3xl font-bold mr-3">Call Logs</span>
          <span className="text-base text-gray-500">View and manage call logs for your account.</span>
        </div>
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-2 items-center">
          {[
            { label: 'All Calls', count: logs.length },
            { label: 'Transferred', count: 0 },
            { label: 'Successful', count: 2 },
            { label: 'Failed', count: 1 },
          ].map(cat => (
            <button
              key={cat.label}
              type="button"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:shadow-sm active:scale-[0.98] ${
                activeCategory === cat.label
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 bg-white text-gray-700'
              }`}
              aria-pressed={activeCategory === cat.label}
              tabIndex={0}
              onClick={() => handleCategory(cat.label)}
            >
              {/* You can add an icon here if you want */}
              <span>{cat.label}</span>
              <span className={`rounded-full px-1.5 py-0.5 text-xs ${
                activeCategory === cat.label
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}>{cat.count}</span>
            </button>
          ))}
          <button
            className="ml-4 border border-gray-300 rounded px-4 py-2 text-gray-900 bg-white shadow-sm"
            onClick={handleClearFilters}
            disabled={selectedFilter.length === 1 && selectedFilter[0] === activeCategory}
          >
            Clear Filters
          </button>
        </div>
        <div className="mb-2 text-gray-500 text-sm">Quick filters show counts for currently loaded results only.</div>
        <div className="mb-4 flex flex-wrap gap-2">
          {/* Main filter buttons */}
          {[
            "Date and Time", "Cost", "Call Type", "Assistant", "Transient Assistant Name",
            "Assistant Phone Number", "Customer Phone Number", "Call ID"
          ].map(f => (
            <button
              key={f}
              type="button"
              className={`flex items-center gap-1 rounded-full !border !border-gray-300 px-2 py-1 hover:bg-gray-100 transition-all
                ${selectedFilter.includes(f) ? 'bg-blue-600 text-white !border-blue-600' : 'bg-white text-gray-700'}
              `}
              aria-haspopup="dialog"
              aria-expanded="false"
              onClick={() => handleFilter(f)}
            >
              {/* Plus in circle icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-3 w-3 fill-current">
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a8,8,0,0,1-8,8H136v32a8,8,0,0,1-16,0V136H88a8,8,0,0,1,0-16h32V88a8,8,0,0,1,16,0v32h32A8,8,0,0,1,176,128Z"></path>
              </svg>
              <div className="line-clamp-1 flex-none text-xs font-medium">{f}</div>
            </button>
          ))}

          {/* Success Evaluation, Ended Reason, Metadata filter buttons (now inside same group) */}
          {['Success Evaluation', 'Ended Reason', 'Metadata'].map(f => (
            <button
              key={f}
              type="button"
              className={`flex items-center gap-1 rounded-full !border !border-gray-300 px-2 py-1 hover:bg-gray-100 transition-all
                ${selectedFilter.includes(f) ? 'bg-blue-600 text-white !border-blue-600' : 'bg-white text-gray-700'}
              `}
              aria-haspopup="dialog"
              aria-expanded="false"
              onClick={() => handleFilter(f)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-3 w-3 fill-current">
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48-88a8,8,0,0,1-8,8H136v32a8,8,0,0,1-16,0V136H88a8,8,0,0,1,0-16h32V88a8,8,0,0,1,16,0v32h32A8,8,0,0,1,176,128Z"></path>
              </svg>
              <div className="line-clamp-1 flex-none text-xs font-medium">{f}</div>
            </button>
          ))}

          {/* Date and Time Modal */}
          {showDateModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowDateModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Select Date and Time Range</h2>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                  <input type="datetime-local" className="w-full border rounded px-3 py-2" value={dateRange.from} onChange={e => setDateRange({...dateRange, from: e.target.value})} />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                  <input type="datetime-local" className="w-full border rounded px-3 py-2" value={dateRange.to} onChange={e => setDateRange({...dateRange, to: e.target.value})} />
                </div>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowDateModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowDateModal(false);
                      if (!selectedFilter.includes('Date and Time')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Date and Time'));
                      }
                      setMessage('Date and Time filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!dateRange.from || !dateRange.to}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Cost Modal */}
          {showCostModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowCostModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Set Cost Range</h2>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Amount</label>
                  <input type="number" min="0" step="0.01" className="w-full border rounded px-3 py-2" value={costRange.min} onChange={e => setCostRange({...costRange, min: e.target.value})} placeholder="e.g. 0.00" />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Amount</label>
                  <input type="number" min="0" step="0.01" className="w-full border rounded px-3 py-2" value={costRange.max} onChange={e => setCostRange({...costRange, max: e.target.value})} placeholder="e.g. 10.00" />
                </div>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowCostModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowCostModal(false);
                      if (!selectedFilter.includes('Cost')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Cost'));
                      }
                      setMessage('Cost filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!costRange.min || !costRange.max}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Call Type Modal */}
          {showCallTypeModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowCallTypeModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Select Call Type</h2>
                <select
                  className="w-full border rounded px-3 py-2 mb-4"
                  value={callType}
                  onChange={e => setCallType(e.target.value)}
                >
                  <option value="">Select type</option>
                  <option value="Inbound">Inbound</option>
                  <option value="Outbound">Outbound</option>
                </select>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowCallTypeModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowCallTypeModal(false);
                      if (callType && !selectedFilter.includes('Call Type')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Call Type'));
                      }
                      setMessage('Call Type filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!callType}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Assistant Modal */}
          {showAssistantModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowAssistantModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Select Assistant</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Search assistant..."
                  value={assistantSearch}
                  onChange={e => setAssistantSearch(e.target.value)}
                />
                <div className="max-h-40 overflow-y-auto mb-4">
                  {agentList
                    .filter(a => a.toLowerCase().includes(assistantSearch.toLowerCase()))
                    .map(a => (
                      <div
                        key={a}
                        className={`px-3 py-2 rounded cursor-pointer ${selectedAssistant === a ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                        onClick={() => setSelectedAssistant(a)}
                      >
                        {a}
                      </div>
                    ))}
                  {agentList.filter(a => a.toLowerCase().includes(assistantSearch.toLowerCase())).length === 0 && (
                    <div className="text-gray-400 px-3 py-2">No assistants found</div>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowAssistantModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowAssistantModal(false);
                      if (selectedAssistant && !selectedFilter.includes('Assistant')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Assistant'));
                      }
                      setMessage('Assistant filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!selectedAssistant}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Transient Assistant Modal */}
          {showTransientAssistantModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowTransientAssistantModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Select Transient Assistant</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Search assistant..."
                  value={transientAssistantSearch}
                  onChange={e => setTransientAssistantSearch(e.target.value)}
                />
                <div className="max-h-40 overflow-y-auto mb-4">
                  {transientAgentList
                    .filter(a => a.toLowerCase().includes(transientAssistantSearch.toLowerCase()))
                    .map(a => (
                      <div
                        key={a}
                        className={`px-3 py-2 rounded cursor-pointer ${selectedTransientAssistant === a ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                        onClick={() => setSelectedTransientAssistant(a)}
                      >
                        {a}
                      </div>
                    ))}
                  {transientAgentList.filter(a => a.toLowerCase().includes(transientAssistantSearch.toLowerCase())).length === 0 && (
                    <div className="text-gray-400 px-3 py-2">No assistants found</div>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowTransientAssistantModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowTransientAssistantModal(false);
                      if (selectedTransientAssistant && !selectedFilter.includes('Transient Assistant Name')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Transient Assistant Name'));
                      }
                      setMessage('Transient Assistant filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!selectedTransientAssistant}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Assistant Phone Number Modal */}
          {showAssistantPhoneModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowAssistantPhoneModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Search Assistant Phone Number</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Enter phone number..."
                  value={assistantPhoneSearch}
                  onChange={e => setAssistantPhoneSearch(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowAssistantPhoneModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowAssistantPhoneModal(false);
                      if (assistantPhoneSearch && !selectedFilter.includes('Assistant Phone Number')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Assistant Phone Number'));
                      }
                      setMessage('Assistant Phone Number filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!assistantPhoneSearch}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Customer Phone Number Modal */}
          {showCustomerPhoneModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowCustomerPhoneModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Search Customer Phone Number</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Enter customer phone number..."
                  value={customerPhoneSearch}
                  onChange={e => setCustomerPhoneSearch(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowCustomerPhoneModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowCustomerPhoneModal(false);
                      if (customerPhoneSearch && !selectedFilter.includes('Customer Phone Number')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Customer Phone Number'));
                      }
                      setMessage('Customer Phone Number filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!customerPhoneSearch}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Call ID Modal */}
          {showCallIdModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowCallIdModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Search Call ID</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Enter Call ID..."
                  value={callIdSearch}
                  onChange={e => setCallIdSearch(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowCallIdModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowCallIdModal(false);
                      if (callIdSearch && !selectedFilter.includes('Call ID')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Call ID'));
                      }
                      setMessage('Call ID filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!callIdSearch}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Success Evaluation Modal */}
          {showSuccessEvalModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowSuccessEvalModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Success Evaluation</h2>
                <select
                  className="w-full border rounded px-3 py-2 mb-4"
                  value={successEval}
                  onChange={e => setSuccessEval(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Pass">Pass</option>
                  <option value="Fail">Fail</option>
                </select>
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowSuccessEvalModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowSuccessEvalModal(false);
                      if (successEval && !selectedFilter.includes('Success Evaluation')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Success Evaluation'));
                      }
                      setMessage('Success Evaluation filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!successEval}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Ended Reason Modal */}
          {showEndedReasonModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowEndedReasonModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Ended Reason</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Enter ended reason..."
                  value={endedReasonSearch}
                  onChange={e => setEndedReasonSearch(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowEndedReasonModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowEndedReasonModal(false);
                      if (endedReasonSearch && !selectedFilter.includes('Ended Reason')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Ended Reason'));
                      }
                      setMessage('Ended Reason filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!endedReasonSearch}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* Metadata Modal */}
          {showMetadataModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
              <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-xs relative">
                <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold" onClick={() => setShowMetadataModal(false)}>&times;</button>
                <h2 className="text-lg font-semibold mb-4">Metadata Filter</h2>
                <input
                  className="w-full border rounded px-3 py-2 mb-2"
                  placeholder="Key"
                  value={metadataKey}
                  onChange={e => setMetadataKey(e.target.value)}
                />
                <input
                  className="w-full border rounded px-3 py-2 mb-4"
                  placeholder="Value"
                  value={metadataValue}
                  onChange={e => setMetadataValue(e.target.value)}
                />
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowMetadataModal(false)}>Cancel</button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => {
                      setShowMetadataModal(false);
                      if (metadataKey && metadataValue && !selectedFilter.includes('Metadata')) {
                        setSelectedFilter(prev => prev.filter(f => f !== 'All Calls').concat('Metadata'));
                      }
                      setMessage('Metadata filter applied');
                      setTimeout(() => setMessage(''), 1500);
                    }}
                    disabled={!metadataKey || !metadataValue}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* (Removed extra filter bar for Success Evaluation, Ended Reason, Metadata) */}
        <div className="flex items-center justify-end space-x-3 mb-4">
          <button
            className="inline-flex select-none items-center justify-center whitespace-nowrap ring-1 ring-transparent disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out active:scale-[0.98] group rounded-lg border hover:shadow-sm hover:shadow-black/10 hover:text-text h-8 w-32 gap-2 border-border/30 bg-white px-3 text-sm font-medium text-text hover:border-border/50 hover:bg-accent/10 dark:bg-background dark:hover:bg-accent/20"
            onClick={handleRefresh}
            type="button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"></path></svg>
            <span>Refresh</span>
          </button>
          <button
            className="inline-flex select-none items-center justify-center whitespace-nowrap ring-1 ring-transparent disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out active:scale-[0.98] group rounded-lg border hover:shadow-sm hover:shadow-black/10 hover:text-text h-8 gap-2 border-border/30 bg-white px-3 text-sm font-medium text-text hover:border-border/50 hover:bg-accent/10 dark:bg-background dark:hover:bg-accent/20 min-w-[110px]"
            onClick={handleExport}
            type="button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-61.66a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L120,164.69V120a8,8,0,0,1,16,0v44.69l10.34-10.35A8,8,0,0,1,157.66,154.34Z"></path></svg>
            <span>Export CSV</span>
          </button>
        </div>
        {message && <div className="mb-4 text-green-600 font-medium">{message}</div>}
        <div className="overflow-x-auto rounded-lg border border-border/50">
          <table className="min-w-full bg-white text-gray-900">
            <thead>
              <tr className="data-[state=selected]:bg-muted h-11 border-b-2 border-border/50 bg-accent/20 transition-colors hover:bg-accent/30 dark:bg-accent/10 dark:hover:bg-accent/20">
                <th className="h-12 align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0 text-center" style={{width: '40px'}} colSpan={1}>
                  {/* Checkbox placeholder */}
                </th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '50px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Call ID</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '160px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Assistant</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '160px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Assistant Phone Number</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '160px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Customer Phone Number</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '120px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Type</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '180px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Ended Reason</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '160px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Success Evaluation</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '120px'}} colSpan={1}><div className="flex cursor-pointer items-center"><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Start Time</div><span className="ml-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-3 w-3 fill-icon/40 transition-transform duration-200 "><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg></span></div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '120px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Duration</div></th>
                <th className="h-12 text-left align-middle text-muted-foreground [&:has([role=checkbox])]:pr-0 whitespace-nowrap border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0" style={{width: '120px'}} colSpan={1}><div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Cost</div></th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center text-gray-500 py-8 text-lg">No Calls Found</td>
                </tr>
              ) : (
                logs.map(log => (
                  <tr key={log.id} className="data-[state=selected]:bg-muted h-11 border-b-2 border-border/50 bg-accent/20 transition-colors hover:bg-accent/30 dark:bg-accent/10 dark:hover:bg-accent/20">
                    <td className="h-12 align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0 text-center"></td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.id}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.assistant}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.assistantPhone}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.customerPhone}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.type}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.endedReason}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.success}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.startTime}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.duration}</td>
                    <td className="h-12 text-left align-middle text-muted-foreground border-r border-border/20 px-3 py-0 text-sm font-medium last:border-r-0">{log.cost}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}