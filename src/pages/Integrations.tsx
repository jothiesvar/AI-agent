import React, { useState } from 'react';
import { SearchIcon, PlusIcon } from 'lucide-react';

export function Integrations() {
  const [showModal, setShowModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customWebsite, setCustomWebsite] = useState('');
  const [customLogo, setCustomLogo] = useState('');
  const [customList, setCustomList] = useState<any[]>([]);
  // For Connect/Configure modal
  const [connectModal, setConnectModal] = useState<{open: boolean, integration: any | null, mode?: 'connect' | 'configure'}>({open: false, integration: null, mode: 'connect'});
  const [connectFields, setConnectFields] = useState<{[key: string]: string}>({});
  const [connectError, setConnectError] = useState('');

  const integrationCategories = [
    {
      name: 'Communication',
      integrations: [
        {
          id: 1,
          name: 'Twilio',
          description: 'SMS, voice, and video integration',
          connected: true,
          logo: 'https://www.twilio.com/favicon.ico',
        },
        {
          id: 2,
          name: 'SendGrid',
          description: 'Email service provider',
          connected: false,
          logo: 'https://cdn.worldvectorlogo.com/logos/sendgrid-1.svg',
        },
        {
          id: 3,
          name: 'Slack',
          description: 'Business communication platform',
          connected: true,
          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/2048px-Slack_icon_2019.svg.png',
        },
      ],
    },
    {
      name: 'Google Apps',
      integrations: [
        {
          id: 20,
          name: 'Google Sheets',
          description: 'Spreadsheet integration',
          connected: false,
          logo: 'https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png',
        },
        {
          id: 21,
          name: 'Google Calendar',
          description: 'Calendar integration',
          connected: false,
          logo: 'https://www.gstatic.com/images/branding/product/1x/calendar_2020q4_48dp.png',
        },
        {
          id: 22,
          name: 'GoHighLevel',
          description: 'CRM and automation platform',
          connected: false,
          logo: 'https://www.gohighlevel.com/favicon.ico',
        },
      ],
    },
    {
      name: 'AI & NLP',
      integrations: [
        {
          id: 7,
          name: 'OpenAI',
          description: 'Advanced AI models and APIs',
          connected: true,
          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/1024px-OpenAI_Logo.svg.png',
        },
        {
          id: 8,
          name: 'Google AI',
          description: 'Machine learning and AI services',
          connected: false,
          logo: 'https://www.google.com/favicon.ico',
        },
        {
          id: 9,
          name: 'Anthropic',
          description: 'Safe and helpful AI systems',
          connected: false,
          logo: 'https://www.anthropic.com/favicon.ico',
        },
        {
          id: 23,
          name: 'Perplexity',
          description: 'AI-powered answer engine',
          connected: false,
          logo: 'https://www.perplexity.ai/favicon.ico',
        },
        {
          id: 24,
          name: 'Claude',
          description: 'Anthropic Claude AI',
          connected: false,
          logo: 'https://claude.ai/favicon.ico',
        },
        {
          id: 25,
          name: 'Custom LLM',
          description: 'Bring your own LLM (endpoint, key, etc.)',
          connected: false,
          logo: '', // No logo for this card
        },
      ],
    },
    {
      name: 'Voice AI Providers',
      integrations: [
        {
          id: 30,
          name: 'ElevenLabs',
          description: 'ElevenLabs voice AI provider',
          connected: false,
          logo: 'https://elevenlabs.io/favicon.ico',
        },
        {
          id: 31,
          name: 'PlayHT',
          description: 'Text-to-speech voice AI',
          connected: false,
          logo: 'https://play.ht/favicon.ico',
        },
        {
          id: 32,
          name: 'Deepgram',
          description: 'Speech-to-text and voice AI',
          connected: false,
          logo: 'https://deepgram.com/favicon.ico',
        },
        {
          id: 33,
          name: 'Rime AI',
          description: 'Smallest AI in the world',
          connected: false,
          logo: 'https://rime.ai/favicon.ico',
        },
      ],
    },
    {
      name: 'Transcribe Providers',
      integrations: [
        {
          id: 40,
          name: 'Deepgram',
          description: 'Speech-to-text transcription',
          connected: false,
          logo: 'https://deepgram.com/favicon.ico',
        },
        {
          id: 41,
          name: 'Gladia',
          description: 'AI audio transcription',
          connected: false,
          logo: 'https://www.gladia.io/favicon.ico',
        },
        {
          id: 42,
          name: 'Azure Speech',
          description: 'Microsoft Azure speech-to-text',
          connected: false,
          logo: 'https://azure.microsoft.com/favicon.ico',
        },
        {
          id: 43,
          name: 'AssemblyAI',
          description: 'AI-powered speech recognition',
          connected: false,
          logo: 'https://www.assemblyai.com/favicon.ico',
        },
        {
          id: 44,
          name: 'Speechmatics',
          description: 'Speech-to-text for any language',
          connected: false,
          logo: 'https://www.speechmatics.com/favicon.ico',
        },
      ],
    },
  ];

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName) return;
    setCustomList([
      {
        id: Date.now(),
        name: customName,
        description: customDesc,
        connected: false,
        logo: customLogo || 'https://cdn-icons-png.flaticon.com/512/565/565547.png',
      },
      ...customList,
    ]);
    setCustomName('');
    setCustomDesc('');
    setCustomWebsite('');
    setCustomLogo('');
    setShowModal(false);
  };

  // Auto-fetch favicon when website changes (robust hostname extraction)
  React.useEffect(() => {
    if (!customWebsite) {
      setCustomLogo('');
      return;
    }
    // Only try to fetch favicon if input looks like a domain (has a dot)
    if (!customWebsite.includes('.')) {
      setCustomLogo('');
      return;
    }
    let url = customWebsite.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    try {
      const { hostname } = new URL(url);
      setCustomLogo(`https://www.google.com/s2/favicons?domain=${hostname}&sz=128`);
    } catch {
      const match = url.match(/([\w-]+\.)+[\w-]+/);
      if (match) {
        setCustomLogo(`https://www.google.com/s2/favicons?domain=${match[0]}&sz=128`);
      } else {
        setCustomLogo('');
      }
    }
  }, [customWebsite]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
        <button
          className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm flex items-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          onClick={() => setShowModal(true)}
        >
          <PlusIcon size={16} className="mr-1" />
          Add Custom Integration
        </button>
      </div>

      {/* Modal for adding custom integration */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowModal(false)}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">Add Custom Integration</h2>
            <form onSubmit={handleAddCustom} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input className="w-full border rounded px-3 py-2" value={customName} onChange={e => setCustomName(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <input className="w-full border rounded px-3 py-2" value={customDesc} onChange={e => setCustomDesc(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Website</label>
                <input className="w-full border rounded px-3 py-2" value={customWebsite} onChange={e => setCustomWebsite(e.target.value)} placeholder="e.g. example.com or https://example.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Logo Preview</label>
                <div className="w-12 h-12 flex items-center justify-center border rounded bg-gray-50">
                  {customLogo ? (
                    <img
                      src={customLogo}
                      alt="Logo preview"
                      className="max-w-full max-h-full object-contain"
                      onError={e => {
                        (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/565/565547.png';
                      }}
                    />
                  ) : (
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/565/565547.png"
                      alt="No logo"
                      className="max-w-full max-h-full object-contain opacity-50"
                    />
                  )}
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <SearchIcon size={18} className="text-gray-400" />
          </div>
          <input type="search" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Search integrations..." />
        </div>
      </div>
      {/* Custom integrations section */}
      {customList.length > 0 && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Custom Integrations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
            {customList.map(integration => (
              <div key={integration.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 mr-3 flex items-center justify-center">
                      <img src={integration.logo} alt={integration.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{integration.name}</h3>
                      <p className="text-xs text-gray-500">{integration.description}</p>
                    </div>
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">Not Connected</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="px-3 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Connect</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {integrationCategories.map(category => <div key={category.name} className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              {category.name}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
            {category.integrations.map(integration => (
              <div key={integration.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    {/* Only render logo div if there is a logo, otherwise render nothing (no placeholder) */}
                    {integration.logo && (
                      <div className="w-10 h-10 mr-3 flex items-center justify-center">
                        <img
                          src={integration.logo}
                          alt={integration.name}
                          className="max-w-full max-h-full object-contain"
                          onError={e => {
                            (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/565/565547.png';
                          }}
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {integration.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {integration.description}
                      </p>
                    </div>
                  </div>
                  <div>
                    {integration.connected ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                        Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                        Not Connected
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-end">
                  {integration.connected ? (
                    <button
                      className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50"
                      onClick={() => {
                        setConnectModal({open: true, integration, mode: 'configure'});
                        // Pre-fill with dummy values for now
                        let field = '';
                        if (integration.name === 'Twilio') field = 'Account SID';
                        if (integration.name === 'SendGrid') field = 'API Key';
                        if (integration.name === 'Slack') field = 'Bot Token';
                        if (integration.name === 'OpenAI') field = 'API Key';
                        setConnectFields(field ? {[field]: '••••••••'} : {});
                        setConnectError('');
                      }}
                    >
                      Configure
                    </button>
                  ) : (
                    <button
                      className="px-3 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                      onClick={() => {
                        setConnectModal({open: true, integration, mode: 'connect'});
                        setConnectFields({});
                        setConnectError('');
                      }}
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))}
      {/* Connect/Configure Modal for Communication integrations */}
      {connectModal.open && connectModal.integration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setConnectModal({open: false, integration: null, mode: 'connect'})}>&times;</button>
            <h2 className="text-lg font-semibold mb-4">
              {connectModal.mode === 'configure' ? `Configure ${connectModal.integration.name}` : `Connect to ${connectModal.integration.name}`}
            </h2>
            <form
              className="space-y-4"
              onSubmit={e => {
                e.preventDefault();
                // Determine required fields for each integration
                let requiredFields = [];
                switch (connectModal.integration.name) {
                  case 'Twilio': requiredFields = ['Account SID']; break;
                  case 'SendGrid': requiredFields = ['API Key']; break;
                  case 'Slack': requiredFields = ['Bot Token', 'Workspace']; break;
                  case 'OpenAI': requiredFields = ['API Key']; break;
                  case 'Google AI': requiredFields = ['API Key']; break;
                  case 'Anthropic': requiredFields = ['API Key']; break;
                  case 'Perplexity': requiredFields = ['API Key']; break;
                  case 'Claude': requiredFields = ['API Key']; break;
                  case 'Custom LLM': requiredFields = ['Model Name', 'Endpoint', 'API Key']; break;
                  case 'Google Sheets': requiredFields = ['OAuth Token']; break;
                  case 'Google Calendar': requiredFields = ['OAuth Token']; break;
                  case 'GoHighLevel': requiredFields = ['API Key']; break;
                  case '11 Labs': requiredFields = ['API Key']; break;
                  case 'PlayHT': requiredFields = ['API Key']; break;
                  case 'Deepgram': requiredFields = ['API Key']; break;
                  case 'Rime AI': requiredFields = ['API Key']; break;
                  case 'Gladia': requiredFields = ['API Key']; break;
                  case 'Azure Speech': requiredFields = ['API Key', 'Region']; break;
                  case 'AssemblyAI': requiredFields = ['API Key']; break;
                  case 'Speechmatics': requiredFields = ['API Key']; break;
                  default: requiredFields = ['API Key']; break;
                }
                for (const field of requiredFields) {
                  if (!connectFields[field]) {
                    setConnectError(`${field} is required.`);
                    return;
                  }
                }
                setConnectModal({open: false, integration: null, mode: 'connect'});
                setConnectError('');
                alert(`${connectModal.mode === 'configure' ? 'Updated' : 'Connected to'} ${connectModal.integration.name}!`);
              }}
            >
              {/* Show required field based on integration */}
              {/* Render all required fields dynamically */}
              {(() => {
                let requiredFields = [];
                switch (connectModal.integration.name) {
                  case 'Twilio': requiredFields = ['Account SID']; break;
                  case 'SendGrid': requiredFields = ['API Key']; break;
                  case 'Slack': requiredFields = ['Bot Token', 'Workspace']; break;
                  case 'OpenAI': requiredFields = ['API Key']; break;
                  case 'Google AI': requiredFields = ['API Key']; break;
                  case 'Anthropic': requiredFields = ['API Key']; break;
                  case 'Perplexity': requiredFields = ['API Key']; break;
                  case 'Claude': requiredFields = ['API Key']; break;
                  case 'Custom LLM': requiredFields = ['Model Name', 'Endpoint', 'API Key']; break;
                  case 'Google Sheets': requiredFields = ['OAuth Token']; break;
                  case 'Google Calendar': requiredFields = ['OAuth Token']; break;
                  case 'GoHighLevel': requiredFields = ['API Key']; break;
                  case '11 Labs': requiredFields = ['API Key']; break;
                  case 'PlayHT': requiredFields = ['API Key']; break;
                  case 'Deepgram': requiredFields = ['API Key']; break;
                  case 'Rime AI': requiredFields = ['API Key']; break;
                  case 'Gladia': requiredFields = ['API Key']; break;
                  case 'Azure Speech': requiredFields = ['API Key', 'Region']; break;
                  case 'AssemblyAI': requiredFields = ['API Key']; break;
                  case 'Speechmatics': requiredFields = ['API Key']; break;
                  default: requiredFields = ['API Key']; break;
                }
                return requiredFields.map(field => (
                  <div key={field}>
                    <label className="block text-sm font-medium mb-1">{field}</label>
                    <input
                      className="w-full border rounded px-3 py-2"
                      value={connectFields[field] || ''}
                      onChange={e => setConnectFields(f => ({...f, [field]: e.target.value}))}
                      required
                    />
                  </div>
                ));
              })()}
              {connectError && <div className="text-red-500 text-sm">{connectError}</div>}
              <div className="flex justify-end">
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                  {connectModal.mode === 'configure' ? 'Update' : 'Connect'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
          </div>
        </div>)}
    </div>
  );
}