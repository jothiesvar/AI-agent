import React, { useState } from 'react';
import { useEscapeClose } from '../hooks/useEscapeClose';
import { UserIcon, UsersIcon, CreditCardIcon, BellIcon, ShieldIcon, KeyIcon } from 'lucide-react';

// API Keys Manager Component (move to top level)
function ApiKeysManager() {
  const [apiKeys, setApiKeys] = React.useState([
    { id: 1, integration: 'OpenAI', key: 'sk-xxxxxx', created: '2025-09-15' },
    { id: 2, integration: 'Slack', key: 'xoxb-xxxxxx', created: '2025-09-15' },
  ]);
  const [showModal, setShowModal] = React.useState(false);
  const [newIntegration, setNewIntegration] = React.useState('');
  const [newKey, setNewKey] = React.useState('');
  const [error, setError] = React.useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newIntegration || !newKey) {
      setError('Integration and API Key are required.');
      return;
    }
    setApiKeys([
      { id: Date.now(), integration: newIntegration, key: newKey, created: new Date().toISOString().slice(0, 10) },
      ...apiKeys,
    ]);
    setNewIntegration('');
    setNewKey('');
    setError('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium text-gray-900">API Keys</h2>
          <p className="mt-1 text-sm text-gray-500">Manage your integration API keys here. Keys added during integration setup will appear here automatically.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm flex items-center hover:bg-indigo-700" onClick={() => setShowModal(true)}>
          Add API Key
        </button>
      </div>
      {/* Modal for adding API key */}
      {showModal && (() => { useEscapeClose(() => setShowModal(false)); return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Add API Key</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Integration</label>
                <input className="w-full border rounded px-3 py-2" value={newIntegration} onChange={e => setNewIntegration(e.target.value)} placeholder="e.g. OpenAI" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">API Key</label>
                <input className="w-full border rounded px-3 py-2" value={newKey} onChange={e => setNewKey(e.target.value)} placeholder="sk-..." />
              </div>
              {error && <div className="text-red-500 text-sm">{error}</div>}
              <div className="flex justify-end">
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add</button>
              </div>
            </form>
          </div>
        </div>
      ); })()}
      {/* Card layout for API keys */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {apiKeys.map(k => (
          <div key={k.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-base font-medium text-gray-900">{k.integration}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">{k.created}</span>
              </div>
              <div className="text-xs text-gray-500 mb-2">API Key</div>
              <div className="font-mono text-sm bg-gray-50 rounded px-2 py-1 break-all select-all">{k.key.replace(/.(?=.{4})/g, '*')}</div>
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <button className="text-red-600 hover:underline text-xs" onClick={() => handleDelete(k.id)}>Delete</button>
              <button className="text-indigo-600 hover:underline text-xs" onClick={() => navigator.clipboard.writeText(k.key)}>Copy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  // Billing modals state
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showEditCardModal, setShowEditCardModal] = useState(false);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [downloaded, setDownloaded] = useState('');
  const tabs = [{
    id: 'profile',
    label: 'Profile',
    icon: <UserIcon size={18} />
  }, {
    id: 'team',
    label: 'Team Members',
    icon: <UsersIcon size={18} />
  }, {
    id: 'billing',
    label: 'Billing',
    icon: <CreditCardIcon size={18} />
  }, {
    id: 'notifications',
    label: 'Notifications',
    icon: <BellIcon size={18} />
  }, {
    id: 'security',
    label: 'Security',
    icon: <ShieldIcon size={18} />
  }, {
    id: 'api',
    label: 'API Keys',
    icon: <KeyIcon size={18} />
  }];
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>
      <div className="bg-white rounded-lg shadow flex flex-col md:flex-row">
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-200">
          <nav className="p-4">
            <ul className="space-y-1">
              {tabs.map(tab => <li key={tab.id}>
                  <button className={`w-full flex items-center px-3 py-2 text-sm rounded-md ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`} onClick={() => setActiveTab(tab.id)}>
                    <span className="mr-3">{tab.icon}</span>
                    {tab.label}
                  </button>
                </li>)}
            </ul>
          </nav>
        </div>
        <div className="flex-1 p-6">
          {activeTab === 'profile' && <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Profile</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update your personal information and preferences.
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium text-xl mr-4">
                  JD
                </div>
                <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                  Change Avatar
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" defaultValue="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" defaultValue="Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" defaultValue="john.doe@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" defaultValue="+1 (555) 123-4567" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" rows={4} defaultValue="Product Manager with 5+ years of experience in SaaS and AI technologies."></textarea>
              </div>
              <div className="flex justify-end">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Save Changes
                </button>
              </div>
            </div>}
          {activeTab === 'team' && <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">
                  Team Members
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your team members and their access permissions.
                </p>
              </div>
              <div className="flex justify-end">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  Invite Team Member
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium mr-3">
                            JD
                          </div>
                          <div className="text-sm font-medium text-gray-900">
                            John Doe
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          john.doe@example.com
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">Admin</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900">
                          Edit
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-medium mr-3">
                            JS
                          </div>
                          <div className="text-sm font-medium text-gray-900">
                            Jane Smith
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          jane.smith@example.com
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">Developer</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900">
                          Edit
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium mr-3">
                            RJ
                          </div>
                          <div className="text-sm font-medium text-gray-900">
                            Robert Johnson
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          robert.johnson@example.com
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">Viewer</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900">
                          Edit
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>}
          {activeTab === 'billing' && <div className="space-y-6">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Billing</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your subscription plan and payment methods.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-medium text-gray-900">
                      Current Plan: Professional
                    </h3>
                    <p className="text-sm text-gray-500">
                      $49/month, billed monthly
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50" onClick={() => setShowPlanModal(true)}>
                      Change Plan
                    </button>
                    <button className="px-3 py-1 text-sm text-red-600 border border-red-200 rounded-md hover:bg-red-50" onClick={() => setShowCancelModal(true)}>
                      Cancel
                    </button>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Next billing date</span>
                    <span className="font-medium">July 15, 2023</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-3">
                  Payment Methods
                </h3>
                <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-6 bg-blue-500 rounded mr-3 flex items-center justify-center text-white text-xs font-bold">
                        VISA
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Visa ending in 4242
                        </p>
                        <p className="text-xs text-gray-500">Expires 12/2024</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full mr-2">
                        Default
                      </span>
                      <button className="text-sm text-gray-500 hover:text-gray-700" onClick={() => setShowEditCardModal(true)}>
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50" onClick={() => setShowAddCardModal(true)}>
                  Add Payment Method
                </button>
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-3">
                  Billing History
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Description
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Receipt
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          Jun 15, 2023
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          Professional Plan - Monthly
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          $49.00
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Paid
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900" onClick={() => setDownloaded('Receipt downloaded!')}>
                            Download
                          </button>
      {/* Modals for billing actions */}
      {showPlanModal && (() => { useEscapeClose(() => setShowPlanModal(false)); return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowPlanModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Change Plan</h2>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 border rounded hover:bg-indigo-50">Starter ($19/mo)</button>
              <button className="w-full px-4 py-2 border rounded hover:bg-indigo-50">Professional ($49/mo)</button>
              <button className="w-full px-4 py-2 border rounded hover:bg-indigo-50">Enterprise ($99/mo)</button>
            </div>
          </div>
        </div>
      ); })()}
      {showCancelModal && (() => { useEscapeClose(() => setShowCancelModal(false)); return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowCancelModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Cancel Subscription</h2>
            <p className="mb-4">Are you sure you want to cancel your subscription? This action cannot be undone.</p>
            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => setShowCancelModal(false)}>No</button>
              <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={() => { setShowCancelModal(false); alert('Subscription cancelled!'); }}>Yes, Cancel</button>
            </div>
          </div>
        </div>
      ); })()}
      {showEditCardModal && (() => { useEscapeClose(() => setShowEditCardModal(false)); return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowEditCardModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Edit Payment Method</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowEditCardModal(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Card Number</label>
                <input className="w-full border rounded px-3 py-2" defaultValue="4242 4242 4242 4242" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Expiry</label>
                  <input className="w-full border rounded px-3 py-2" defaultValue="12/2024" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">CVC</label>
                  <input className="w-full border rounded px-3 py-2" defaultValue="123" />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      ); })()}
      {showAddCardModal && (() => { useEscapeClose(() => setShowAddCardModal(false)); return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowAddCardModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Add Payment Method</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowAddCardModal(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1">Card Number</label>
                <input className="w-full border rounded px-3 py-2" placeholder="Card number" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Expiry</label>
                  <input className="w-full border rounded px-3 py-2" placeholder="MM/YY" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">CVC</label>
                  <input className="w-full border rounded px-3 py-2" placeholder="CVC" />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add</button>
              </div>
            </form>
          </div>
        </div>
      ); })()}
      {downloaded && <div className="text-green-600 text-sm mt-2">{downloaded}</div>}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          May 15, 2023
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          Professional Plan - Monthly
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          $49.00
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Paid
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900">
                            Download
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          Apr 15, 2023
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          Professional Plan - Monthly
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          $49.00
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Paid
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900">
                            Download
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>}
          {activeTab === 'api' && <ApiKeysManager />}
          {activeTab !== 'profile' && activeTab !== 'team' && activeTab !== 'billing' && activeTab !== 'api' && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {tabs.find(tab => tab.id === activeTab)?.label}
                </h3>
                <p className="text-gray-500">
                  This section is under development.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>;
}