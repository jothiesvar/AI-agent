
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusIcon, SearchIcon, FilterIcon, GridIcon, ListIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { AgentCard } from '../components/agents/AgentCard';
import { AgentList } from '../components/agents/AgentList';
// import { Select } from '../components/ui/Select';
import { agents } from '../data/agents';



// CollapsibleSection component for modal sections
type SectionKeys = 'model' | 'voice' | 'transcriber' | 'tools' | 'analysis' | 'advanced' | 'compliance';
type OpenSectionsState = {
  model: boolean;
  voice: boolean;
  transcriber: boolean;
  tools: boolean;
  analysis: boolean;
  advanced: boolean;
  compliance: boolean;
};
type CollapsibleSectionProps = {
  label: string;
  sectionKey: SectionKeys;
  openSections: OpenSectionsState;
  setOpenSections: React.Dispatch<React.SetStateAction<OpenSectionsState>>;
  children: React.ReactNode;
};

function CollapsibleSection({ label, sectionKey, openSections, setOpenSections, children }: CollapsibleSectionProps) {
  const isOpen = openSections[sectionKey];
  const toggleSection = () => {
    setOpenSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };
  return (
    <div className="mb-4 border rounded-lg">
      <button
        type="button"
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-t-lg focus:outline-none"
        onClick={toggleSection}
      >
        <span className="font-semibold text-gray-800">{label}</span>
        {isOpen ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
      </button>
      {isOpen && <div className="p-4 bg-white">{children}</div>}
    </div>
  );
}

// Small inline collapsible used inside the large fields panel for nested sections
function InlineCollapsible({ id, title, description, children } : { id: string; title: string; description?: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col rounded-md border border-border mb-4">
      <button
        type="button"
        aria-controls={id}
        aria-expanded={open}
        className="group flex w-full flex-row items-center justify-between border-b bg-secondary p-4 text-justify rounded-md"
        onClick={() => setOpen(s => !s)}
      >
        <div className="flex w-[95%] flex-col items-start">
          <div className="flex flex-row items-center">
            <h2 className="text-lg font-medium text-text">{title}</h2>
          </div>
          {description && <p className="text-xs text-text/60 mt-1">{description}</p>}
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className={`transform transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}>
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
        </svg>
      </button>
      <div id={id} className={`overflow-hidden transition-[height,opacity] duration-200 ${open ? 'block p-4' : 'hidden'}`}>
        {children}
      </div>
    </div>
  );
}

interface Agent {
  id: number;
  name: string;
  description: string;
  type: string;
  status: string;
  conversations: number;
  created: string;
  lastModified: string;
  accuracy: number;
  flowModel?: string;
  files?: File[] | string[];
}

export function Agents() {
  // --- Modal state ---
  const [isFormVisible, setFormVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);


  // --- Modal field states ---
  // These are only used when the modal is open
  const [openSections, setOpenSections] = useState<OpenSectionsState>({ model: true, voice: false, transcriber: false, tools: false, analysis: false, advanced: false, compliance: false });
  const [summaryOpen, setSummaryOpen] = useState(true);
  const [successOpen, setSuccessOpen] = useState(true);
  const [structuredOpen, setStructuredOpen] = useState(true);
  const [modelFiles, setModelFiles] = useState<File[]>([]);
  const [modelTemperature, setModelTemperature] = useState(0.5);
  const [showPunctMenu, setShowPunctMenu] = useState(false);
  const [selectedPunct, setSelectedPunct] = useState<string[]>([]);
  const punctuationOptions = [
    '。', '，', '.', '!', '?', ';', ')', '،', '۔', '।', '॥', '|', '||', ',', ':'
  ];
  const [denoisingEnabled, setDenoisingEnabled] = useState(false);
  const [useNumerals, setUseNumerals] = useState(false);
  const [enableEndCall, setEnableEndCall] = useState(false);
  const [enableDialKeypad, setEnableDialKeypad] = useState(false);
  // Keypad input settings
  const [keypadTimeoutSeconds, setKeypadTimeoutSeconds] = useState<number>(2);
  const [keypadDelimiterHash, setKeypadDelimiterHash] = useState<boolean>(false);
  const [keypadDelimiterStar, setKeypadDelimiterStar] = useState<boolean>(false);
  // Messaging / Server settings
  const [serverUrl, setServerUrl] = useState<string>('');
  const [serverTimeoutSeconds, setServerTimeoutSeconds] = useState<number>(20);
  const [selectedCredential, setSelectedCredential] = useState<string>('');
  const [headersList, setHeadersList] = useState<Array<{ key: string; value: string }>>([]);
  const [voicemailMessage, setVoicemailMessage] = useState<string>('Please call back when you\'re available.');
  const [endCallMessage, setEndCallMessage] = useState<string>('Goodbye.');
  const [idleMessageMaxSpokenCount, setIdleMessageMaxSpokenCount] = useState<number>(3);
  const [idleTimeoutSeconds, setIdleTimeoutSeconds] = useState<number>(7.5);
  // Client messages options & dropdown state
  const clientMessageOptions = [
    { value: '(select all)', label: '(Select All)' },
    { value: 'conversation-update', label: 'conversation-update' },
    { value: 'function-call', label: 'function-call' },
    { value: 'function-call-result', label: 'function-call-result' },
    { value: 'hang', label: 'hang' },
    { value: 'metadata', label: 'metadata' },
    { value: 'model-output', label: 'model-output' },
    { value: 'speech-update', label: 'speech-update' },
    { value: 'status-update', label: 'status-update' },
    { value: 'transcript', label: 'transcript' },
    { value: 'tool-calls', label: 'tool-calls' },
    { value: 'tool-calls-result', label: 'tool-calls-result' },
    { value: 'tool.completed', label: 'tool.completed' },
    { value: 'transfer-update', label: 'transfer-update' },
    { value: 'user-interrupted', label: 'user-interrupted' },
    { value: 'voice-input', label: 'voice-input' },
    { value: 'workflow.node.started', label: 'workflow.node.started' },
  ];
  const [selectedClientMessages, setSelectedClientMessages] = useState<string[]>(['metadata']);
  const [showClientMessagesDropdown, setShowClientMessagesDropdown] = useState<boolean>(false);
  const clientMessagesRef = useRef<HTMLDivElement | null>(null);
  const toggleClientMessage = (val: string) => {
    if (val === '(select all)') {
      const allVals = clientMessageOptions.filter(o => o.value !== '(select all)').map(o => o.value);
      const allSelected = allVals.every(v => selectedClientMessages.includes(v));
      setSelectedClientMessages(allSelected ? [] : allVals);
      return;
    }
    setSelectedClientMessages(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (clientMessagesRef.current && !clientMessagesRef.current.contains(e.target as Node)) {
        setShowClientMessagesDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);
  // Advanced / Privacy states
  const [hipaaCompliance, setHipaaCompliance] = useState(false);
  const [audioRecording, setAudioRecording] = useState(true);
  const [loggingEnabledState, setLoggingEnabledState] = useState(true);
  const [transcriptEnabled, setTranscriptEnabled] = useState(true);
  const [audioRecordingFormat, setAudioRecordingFormat] = useState('WAV');
  const [videoRecordingEnabled, setVideoRecordingEnabled] = useState(false);
  // Start Speaking Plan state
  const [waitSeconds, setWaitSeconds] = useState<number>(0.4);
  const [smartEndpointing, setSmartEndpointing] = useState<string>('Off');
  const [onPunctuationSeconds, setOnPunctuationSeconds] = useState<number>(0.1);
  const [onNoPunctuationSeconds, setOnNoPunctuationSeconds] = useState<number>(1.5);
  const [onNumberSeconds, setOnNumberSeconds] = useState<number>(0.5);
  // Voicemail detection + Stop Speaking Plan state
  const [voicemailProvider, setVoicemailProvider] = useState<string>('Off');
  const [numWords, setNumWords] = useState<number>(0);
  const [voiceSeconds, setVoiceSeconds] = useState<number>(0.2);
  const [backoffSeconds, setBackoffSeconds] = useState<number>(1);
  // Call Timeout Settings state
  const [silenceTimeoutSeconds, setSilenceTimeoutSeconds] = useState<number>(30);
  const [maxDurationSeconds, setMaxDurationSeconds] = useState<number>(600);
  const countryList = [
    { code: '+1', name: 'United States', flag: '🇺🇸' },
    { code: '+91', name: 'India', flag: '🇮🇳' },
    { code: '+44', name: 'United Kingdom', flag: '🇬🇧' },
    { code: '+61', name: 'Australia', flag: '🇦🇺' },
    { code: '+81', name: 'Japan', flag: '🇯🇵' },
    { code: '+49', name: 'Germany', flag: '🇩🇪' },
    { code: '+33', name: 'France', flag: '🇫🇷' },
    { code: '+86', name: 'China', flag: '🇨🇳' },
    { code: '+971', name: 'UAE', flag: '🇦🇪' },
    { code: '+7', name: 'Russia', flag: '🇷🇺' },
    // ...add more as needed
  ];
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countryList[0]);
  const [confidence, setConfidence] = useState(0.4);
  // Compliance-related state
  const [requireConsent, setRequireConsent] = useState<boolean>(true);
  const [emergencyCallsEnabled, setEmergencyCallsEnabled] = useState<boolean>(true);
  const [dataRetentionDays, setDataRetentionDays] = useState<number>(30);
  const [allowedComplianceCountries, setAllowedComplianceCountries] = useState<string[]>([countryList[0].code]);
  const [complianceNotes, setComplianceNotes] = useState<string>('');
  // Feature flag: enterprise-only features
  const [isEnterpriseAccount] = useState<boolean>(false);
  // Transcriber provider state
  const [transcriberProvider, setTranscriberProvider] = useState('Deepgram');
  // List/grid/filter states
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState('All Types');
  const [filterStatus, setFilterStatus] = useState('All Statuses');

  // When modal opens, initialize all modal field states
  useEffect(() => {
    if (!isFormVisible) return;
    if (modalMode === 'edit' && editingAgent) {
      // Pre-fill from agent (example: only a few fields for now, expand as needed)
      setModelFiles([]); // TODO: map agent.files if present
      setModelTemperature(0.5); // TODO: map agent value if present
      setSelectedPunct([]);
      setDenoisingEnabled(false);
      setUseNumerals(false);
      setEnableEndCall(false);
      setEnableDialKeypad(false);
      setSelectedCountry(countryList[0]);
      setConfidence(0.4);
      setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false, advanced: false, compliance: false });
    } else if (modalMode === 'create') {
      setModelFiles([]);
      setModelTemperature(0.5);
      setSelectedPunct([]);
      setDenoisingEnabled(false);
      setUseNumerals(false);
      setEnableEndCall(false);
      setEnableDialKeypad(false);
      setSelectedCountry(countryList[0]);
      setConfidence(0.4);
      setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false, advanced: false, compliance: false });
    }
  }, [isFormVisible, modalMode, editingAgent]);

  // --- Modal open handlers ---
  const handleCreateAgent = () => {
    setModalMode('create');
    setEditingAgent(null);
    setFormVisible(true);
    setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false, advanced: false, compliance: false });
    // Reset all modal field states here (see below)
  };
  const handleEditAgent = (agent: Agent) => {
    setModalMode('edit');
    setEditingAgent(agent);
    setFormVisible(true);
    setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false, advanced: false, compliance: false });
    // Pre-fill all modal field states from agent here (see below)
  };

  // --- Pass handleEditAgent to AgentCard ---
  // ...existing code...
  // In AgentCard usage:
  // <AgentCard key={agent.id} agent={agent} onEdit={handleEditAgent} />

  // --- Modal logic (see below for full modal refactor) ---
  // ...existing code...
  // left column: create + search + list
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [query, setQuery] = useState('');
  const tabs = ['Model','Voice','Transcriber','Tools','Analysis','Advanced','Compliance','Widget','Structured Outputs'];
  const [activeTab, setActiveTab] = useState('Model');
  const modelRef = useRef<HTMLDivElement | null>(null);
  const voiceRef = useRef<HTMLDivElement | null>(null);
  const transcriberRef = useRef<HTMLDivElement | null>(null);
  const toolsRef = useRef<HTMLDivElement | null>(null);
  const analysisRef = useRef<HTMLDivElement | null>(null);
  const advancedRef = useRef<HTMLDivElement | null>(null);
  const complianceRef = useRef<HTMLDivElement | null>(null);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const structuredRef = useRef<HTMLDivElement | null>(null);

  function navigateToTab(tab: string) {
    setActiveTab(tab);
    // open known collapsible sections if applicable
    if (tab === 'Model') setOpenSections(p => ({ ...p, model: true }));
    if (tab === 'Voice') setOpenSections(p => ({ ...p, voice: true }));
    if (tab === 'Transcriber') setOpenSections(p => ({ ...p, transcriber: true }));
    if (tab === 'Tools') setOpenSections(p => ({ ...p, tools: true }));
    if (tab === 'Analysis') setOpenSections(p => ({ ...p, analysis: true }));
  if (tab === 'Advanced') setOpenSections(p => ({ ...p, advanced: true }));
  if (tab === 'Compliance') setOpenSections(p => ({ ...p, compliance: true }));

    const map: Record<string, React.RefObject<HTMLDivElement>> = {
      'Model': modelRef,
      'Voice': voiceRef,
      'Transcriber': transcriberRef,
      'Tools': toolsRef,
      'Analysis': analysisRef,
      'Advanced': advancedRef,
      'Compliance': complianceRef,
      'Widget': widgetRef,
      'Structured Outputs': structuredRef
    };
    const r = map[tab];
    if (r && r.current) {
      r.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  const [slideIn, setSlideIn] = useState(true);

  // trigger slide-in animation when activeTab changes
  useEffect(() => {
    setSlideIn(false);
    const t = setTimeout(() => setSlideIn(true), 10);
    return () => clearTimeout(t);
  }, [activeTab]);

  const filteredAgents = agents.filter(a => a.name.toLowerCase().includes(query.toLowerCase()));

  const selectAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setModalMode('edit');
    setEditingAgent(agent);
    setFormVisible(true);
    setActiveTab('Model');
  };

  const createNew = () => {
    handleCreateAgent();
    setSelectedAgent(null);
    setActiveTab('Model');
  };

  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Left Sidebar */}
      <aside className="col-span-12 md:col-span-3 lg:col-span-3 space-y-4">
        <div className="sticky top-6">
          <button
            className="w-full px-4 py-2 bg-green-600 text-white rounded-md text-sm flex items-center justify-center hover:bg-green-700 focus:outline-none"
            onClick={createNew}
          >
            <PlusIcon size={16} className="mr-2" />
            + Create Assistant
          </button>

          <div className="mt-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <SearchIcon size={18} className="text-gray-400" />
              </div>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search assistants..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="mt-4 bg-white rounded-lg shadow p-2 max-h-[60vh] overflow-auto">
              {filteredAgents.map(agent => (
                <div key={agent.id} className={`px-3 py-2 rounded-md cursor-pointer hover:bg-indigo-50 ${selectedAgent?.id === agent.id ? 'bg-indigo-50' : ''}`} onClick={() => selectAgent(agent)}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-800">{agent.name}</div>
                      <div className="text-xs text-gray-500">{agent.type} • {agent.status}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="col-span-12 md:col-span-9 lg:col-span-9">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{selectedAgent ? selectedAgent.name : 'New Assistant'}</h1>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm">Test</button>
            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm">Talk</button>
            <button className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Publish</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b">
          <nav className="flex space-x-4">
            {tabs.map(t => (
              <button key={t} onClick={() => navigateToTab(t)} className={`pb-2 ${activeTab === t ? 'border-b-2 border-indigo-600 text-indigo-600 font-semibold' : 'text-gray-600'}`}>
                {t}
              </button>
            ))}
          </nav>
        </div>

        {/* Panel - reusing the modal content but inline */}
        <div className="relative w-full max-w-full bg-white rounded-lg shadow-lg flex flex-col">
          <h2 className="sr-only">Create / Edit Assistant</h2>
          {/* animated panel: when activeTab changes we briefly reset `slideIn` to trigger the slide animation */}
          <div className="overflow-hidden">
            <div
              key={activeTab}
              className={`transform transition-all duration-300 ease-out ${slideIn ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}
            >
              <div className="overflow-y-auto px-6 pb-8" style={{ maxHeight: '70vh' }}>
            {/* Render all sections in a single scrollable page. Tabs will scroll to each section. */}
            <div ref={modelRef}>
              <CollapsibleSection label="Model" sectionKey="model" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* provider / model / first message / prompt / files / tokens / temp */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="OpenAI">
                      <option value="OpenAI">OpenAI</option>
                      <option value="Anthropic">Anthropic</option>
                      <option value="Google">Google</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="gpt-4">
                      <option value="gpt-4">GPT-4</option>
                      <option value="gpt-3.5">GPT-3.5</option>
                      <option value="claude-3">Claude 3</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Message Mode</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="assistantFirst">
                      <option value="assistantFirst">Assistant speaks first</option>
                      <option value="userFirst">User speaks first</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">System Prompt</label>
                    <textarea className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 min-h-[80px]" placeholder="This is a blank template with minimal defaults. You can change the model, temperature, and messages."></textarea>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Files</label>
                    <div className="mb-2">
                      {modelFiles.length === 0 && (
                        <div className="italic text-gray-400 text-sm">No files selected.</div>
                      )}
                      {modelFiles.length > 0 && (
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                          {modelFiles.map((file, idx) => (
                            <li key={file.name + file.size + idx} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded px-2 py-1 mb-1">
                              <span className="truncate max-w-xs">{file.name}</span>
                              <button
                                type="button"
                                className="ml-2 text-gray-400 hover:text-red-500 text-lg font-bold focus:outline-none"
                                aria-label={`Remove ${file.name}`}
                                onClick={() => setModelFiles(files => files.filter((_, i) => i !== idx))}
                              >
                                &times;
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <label htmlFor="model-file-upload" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md text-sm cursor-pointer hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                      Upload or Select File
                      <input
                        id="model-file-upload"
                        type="file"
                        className="hidden"
                        multiple
                        accept=".csv,.pdf,.doc,.docx"
                        onChange={e => {
                          if (e.target.files) {
                            setModelFiles(Array.from(e.target.files));
                          }
                        }}
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Tokens</label>
                    <input type="number" className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3" min="1" max="32000" defaultValue="2048" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Temperature</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={modelTemperature}
                        onChange={e => setModelTemperature(Number(e.target.value))}
                        className="w-full"
                        aria-label="Temperature slider"
                      />
                      <input
                        type="number"
                        min="0"
                        max="1"
                        step="0.01"
                        value={modelTemperature}
                        onChange={e => {
                          let val = Number(e.target.value);
                          if (isNaN(val)) val = 0;
                          if (val < 0) val = 0;
                          if (val > 1) val = 1;
                          setModelTemperature(val);
                        }}
                        className="text-xs text-gray-700 w-16 text-right tabular-nums border border-gray-300 rounded px-1 py-0.5 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                        aria-label="Temperature value"
                      />
                    </div>
                  </div>
                </div>
              </CollapsibleSection>
            </div>

            <div ref={voiceRef}>
              <CollapsibleSection label="Voice" sectionKey="voice" openSections={openSections} setOpenSections={setOpenSections}>
                {/* voice content reused from modal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Provider</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="Yogi">
                      <option value="Yogi">Yogi</option>
                      <option value="ElevenLabs">ElevenLabs</option>
                      <option value="Google">Google</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Voice</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="Elliot">
                      <option value="Elliot">Elliot</option>
                      <option value="Samantha">Samantha</option>
                      <option value="John">John</option>
                    </select>
                  </div>
                </div>
              </CollapsibleSection>
            </div>

            <div ref={transcriberRef}>
              <CollapsibleSection label="Transcriber" sectionKey="transcriber" openSections={openSections} setOpenSections={setOpenSections}>
                {/* transcriber content reused */}
                <div className="px-2">
                  <div className="flex flex-row gap-x-4 p-2 pb-4">
                    <div className="flex flex-1 flex-col space-y-1 py-1">
                      <label className="font-medium ml-1 flex flex-row items-center text-sm text-gray-700" htmlFor="transcriber-provider">Provider</label>
                      <select
                        id="transcriber-provider"
                        className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm border border-gray-300 text-gray-900 shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                        value={transcriberProvider}
                        onChange={e => setTranscriberProvider(e.target.value)}
                      >
                        <option value="Assembly AI">Assembly AI</option>
                        <option value="Azure">Azure</option>
                        <option value="Deepgram">Deepgram</option>
                        <option value="11labs">11labs</option>
                        <option value="Gladia">Gladia</option>
                        <option value="Google">Google</option>
                        <option value="OpenAI">OpenAI</option>
                        <option value="Speechmatics">Speechmatics</option>
                        <option value="Talkscriber">Talkscriber</option>
                        <option value="Cartesia">Cartesia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </CollapsibleSection>
            </div>

            <div ref={toolsRef}>
              <CollapsibleSection label="Tools" sectionKey="tools" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="space-y-6">
                  <p className="text-sm text-gray-700 mb-2">Tools enable voicebots to perform actions during calls. Add tools from the Tools Library to connect with Make.com or GHL workflows, or create custom tools with your backend.</p>
                </div>
              </CollapsibleSection>
            </div>

            <div ref={analysisRef} id="analysis-tab-content" data-testid="analysis-tab-content" className="flex flex-col" role="tabpanel" aria-labelledby="assistant-tab-analysis">
              <CollapsibleSection label="Analysis" sectionKey="analysis" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="flex flex-col gap-y-6">
                  <div data-state={summaryOpen ? 'open' : 'closed'} id="collapsible-summary-content">
                    <InlineCollapsible id="summary-inline" title="Summary" description="This is the prompt that's used to summarize the call. The output is stored in call.analysis.summary. You can also find the summary in the Call Logs Page.">
                      <div className="m-[-1px] overflow-hidden px-4 shadow-md shadow-black/10">
                        <div className="py-4">
                          <div className="space-y-2">
                            <div className="flex items-start">
                              <div>
                                <label className="text-sm font-medium">Prompt</label>
                              </div>
                            </div>
                            <textarea
                              className="flex w-full text-text rounded-md text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 shadow-sm shadow-black/10 border px-3 py-2 border-neutral-700 bg-secondary h-auto min-h-40 hover:bg-foreground"
                              name="analysisPlan.summaryPlan.prompt"
                              placeholder="You are an expert note-taker. You will be given a transcript of a call. Summarize the call in 2-3 sentences, if applicable."
                            />
                          </div>
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-border" />

                        <div className="space-y-2 flex w-full flex-col items-start justify-between gap-2 py-2 pb-4 md:gap-4 lg:flex-row lg:items-center">
                          <div className="flex w-full flex-col lg:w-3/5">
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text" htmlFor="analysisPlan.summaryPlan.timeoutSeconds">Summary request timeout in seconds.</label>
                          </div>
                          <div className="flex w-full flex-row-reverse items-center gap-2 md:w-2/5">
                            <div className="flex h-10 min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                              <span className="text-md text-text/60">10</span>
                            </div>
                            <div className="flex-1">
                              <input type="range" min={1} max={60} defaultValue={10} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">1 (sec)</div><div className="ml-auto">60 (sec)</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-border" />

                        <div className="space-y-2 flex w-full flex-col items-start justify-between gap-2 py-2 pb-4 md:gap-4 lg:flex-row lg:items-center">
                          <div className="flex w-full flex-col lg:w-3/5">
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text" htmlFor="analysisPlan.minMessagesThreshold">Minimum number of messages to trigger analysis.</label>
                          </div>
                          <div className="flex w-full flex-row-reverse items-center gap-2 md:w-2/5">
                            <div className="flex h-10 min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-text shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                              <span className="text-md text-text/60">2</span>
                            </div>
                            <div className="flex-1">
                              <input type="range" min={0} max={10} defaultValue={2} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0</div><div className="ml-auto">10</div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </InlineCollapsible>
                  </div>

                  <div data-state={successOpen ? 'open' : 'closed'} id="collapsible-success-evaluation-content">
                    <InlineCollapsible id="success-eval-inline" title="Success Evaluation" description="Evaluate if your call was successful. You can use Rubric standalone or in combination with Success Evaluation Prompt. If both are provided, they are concatenated into appropriate instructions.">
                      <div className="m-[-1px] overflow-hidden px-4 shadow-md shadow-black/10">
                        <div className="py-4">
                          <div className="space-y-2">
                            <div className="flex items-start">
                              <div>
                                <label className="text-sm font-medium">Prompt</label>
                                <p className="text-xs text-muted-foreground">This is the prompt that's used to evaluate if the call was successful.</p>
                              </div>
                            </div>
                            <textarea
                              className="flex w-full text-text rounded-md text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 shadow-sm shadow-black/10 border px-3 py-2 border-neutral-700 bg-secondary h-auto min-h-40 hover:bg-foreground"
                              name="analysisPlan.successEvaluationPlan.prompt"
                              placeholder="You are an expert call evaluator. You will be given a transcript of a call and the system prompt of the AI participant. Determine if the call was successful based on the objectives inferred from the system prompt."
                            />
                          </div>
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-border" />

                        <div className="space-y-2 flex flex-col py-4" data-testid="success-evaluation-rubric-form-item">
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor=":rd6:-form-item" data-testid="success-evaluation-rubric-label">Success Evaluation Rubric</label>
                            <p className="text-xs text-text/60">This enforces the rubric of the evaluation upon the Success Evaluation.</p>
                          </div>
                          <button type="button" role="combobox" aria-controls="radix-:rd7:" aria-expanded={false} aria-autocomplete="none" dir="ltr" data-state="closed" data-placeholder="" className="flex w-full items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm ring-offset-background focus:border focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-auto border border-border text-text shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground" data-testid="success-evaluation-rubric-select-trigger">
                            <span style={{pointerEvents: 'none'}}>Select Evaluation Rubric</span>
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50" aria-hidden="true"><path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                          </button>
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-border" />

                        <div className="space-y-2 flex w-full flex-col items-start justify-between gap-2 py-2 pb-4 md:gap-4 lg:flex-row lg:items-center">
                          <div className="flex w-full flex-col lg:w-3/5">
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text" htmlFor="analysisPlan.successEvaluationPlan.timeoutSeconds">Success evaluation request timeout in seconds.</label>
                          </div>
                          <div className="flex w-full flex-row-reverse items-center gap-2 md:w-2/5">
                            <div className="flex h-10 min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                              <span className="text-md text-text/60">10</span>
                            </div>
                            <div className="flex-1">
                              <input type="range" min={1} max={60} defaultValue={10} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">1 (sec)</div><div className="ml-auto">60 (sec)</div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </InlineCollapsible>
                  </div>

                  <div data-state={structuredOpen ? 'open' : 'closed'} id="collapsible-structured-data-content">
                    <InlineCollapsible id="structured-data-inline" title="Structured Data" description="Extract structured data from call conversation. You can use Data Schema standalone or in combination with Structured Data Prompt. If both are provided, they are concatenated into appropriate instructions.">
                      <div className="m-[-1px] overflow-hidden px-4 shadow-md shadow-black/10">
                        <div className="space-y-2 flex flex-col py-4" data-testid="structured-data-prompt-form-item">
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor=":rdj:-form-item" data-testid="structured-data-prompt-label">Prompt</label>
                            <p className="text-xs text-text/60" data-testid="structured-data-prompt-description">This is the prompt that's used to extract structured data from the call.</p>
                          </div>
                          <textarea
                            className="w-full rounded-md text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 bg-transparent px-3 flex flex-row items-center justify-between gap-2 py-2 box-border h-auto min-h-40 resize-y border border-border text-text shadow-sm shadow-black/10 transition-all duration-150 ease-in-out placeholder:text-text/40 hover:bg-foreground"
                            name="analysisPlan.structuredDataPlan.prompt"
                            placeholder="You will be given a transcript of a call and the system prompt of the AI participant. Extract..."
                            data-testid="structured-data-prompt-textarea"
                          />
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-white/5" />

                        <div className="space-y-2 flex w-full flex-col items-start justify-between gap-2 py-2 pb-4 md:gap-4 lg:flex-row lg:items-center">
                          <div className="flex w-full flex-col lg:w-3/5">
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text" htmlFor="analysisPlan.structuredDataPlan.timeoutSeconds">Structured data request timeout in seconds.</label>
                          </div>
                          <div className="flex w-full flex-row-reverse items-center gap-2 md:w-2/5">
                            <div className="flex h-10 min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                              <span className="text-md text-text/60">10</span>
                            </div>
                            <div className="flex-1">
                              <input type="range" min={1} max={60} defaultValue={10} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">1 (sec)</div><div className="ml-auto">60 (sec)</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full scale-110 bg-white/5" />

                        <div className="w-full space-y-4 py-4">
                          <div>
                            <button className="inline-flex select-none items-center justify-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out active:scale-[0.98] group rounded-lg bg-border/50 hover:bg-secondary hover:border-border text-text/50 h-10 px-4 w-auto" type="button">Add Property</button>
                          </div>
                        </div>
                      </div>
                    </InlineCollapsible>
                  </div>
                </div>
              </CollapsibleSection>
            </div>

            <div ref={advancedRef}>
              <CollapsibleSection label="Advanced" sectionKey="advanced" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="flex flex-col gap-y-6">
                  <InlineCollapsible id="privacy-inline" title="Privacy" description="This section allows you to configure the privacy settings for the assistant.">
                    <div className="overflow-hidden px-4">
                      <div className="overflow-hidden">
                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2" data-testid="hipaa-compliance-form-item">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor="hipaa-compliance" data-testid="hipaa-compliance-label">HIPAA Compliance
                                <button type="button" className="ml-2">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="cursor-pointer fill-gray-600/50 gray:fill-gray-600" data-testid="hipaa-compliance-info-icon"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path></svg>
                                </button>
                              </label>
                              <p className="text-xs text-text/60" data-testid="hipaa-compliance-description">When this is enabled, no logs, recordings, or transcriptions will be stored unless custom storage and credentials are configured.</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={hipaaCompliance}
                              data-state={hipaaCompliance ? 'checked' : 'unchecked'}
                              data-testid="hipaa-compliance-switch"
                              onClick={() => setHipaaCompliance(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${hipaaCompliance ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-2 ring-gray-300 transition-transform ${hipaaCompliance ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2" data-testid="recording-enabled-form-item">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 text-sm text-text" htmlFor="audio-recording" data-testid="recording-enabled-label">Audio Recording</label>
                              <p className="text-xs text-text/60" data-testid="recording-enabled-description">Record the conversation. Disable on this assistant to keep its portion of squad conversations private.</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={audioRecording}
                              data-state={audioRecording ? 'checked' : 'unchecked'}
                              data-testid="recording-enabled-switch"
                              onClick={() => setAudioRecording(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${audioRecording ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-2 ring-gray-300 transition-transform ${audioRecording ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2" data-testid="logging-enabled-form-item">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 text-sm text-text" htmlFor="logging-enabled" data-testid="logging-enabled-label">Logging</label>
                              <p className="text-xs text-text/60" data-testid="logging-enabled-description">Enable or disable logging during a call. Disable on this assistant to keep its portion of squad conversations private.</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={loggingEnabledState}
                              data-state={loggingEnabledState ? 'checked' : 'unchecked'}
                              data-testid="logging-enabled-switch"
                              onClick={() => setLoggingEnabledState(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${loggingEnabledState ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-2 ring-gray-300 transition-transform ${loggingEnabledState ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2" data-testid="transcript-enabled-form-item">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M100,56H40A16,16,0,0,0,24,72v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,100,56Zm0,80H40V72h60ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Zm0,80H156V72h60Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 text-sm text-text" htmlFor="transcript-enabled" data-testid="transcript-enabled-label">Transcript</label>
                              <p className="text-xs text-text/60" data-testid="transcript-enabled-description">Enable or disable transcription during a call. Disable on this assistant to keep its portion of squad conversations private.</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={transcriptEnabled}
                              data-state={transcriptEnabled ? 'checked' : 'unchecked'}
                              data-testid="transcript-enabled-switch"
                              onClick={() => setTranscriptEnabled(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${transcriptEnabled ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-2 ring-gray-300 transition-transform ${transcriptEnabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M210.3,56.34l-80-24A8,8,0,0,0,120,40V148.26A48,48,0,1,0,136,184V98.75l69.7,20.91A8,8,0,0,0,216,112V64A8,8,0,0,0,210.3,56.34ZM88,216a32,32,0,1,1,32-32A32,32,0,0,1,88,216ZM200,101.25l-64-19.2V50.75L200,70Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor="audio-recording-format">Audio Recording Format
                                <button type="button" className="ml-2">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="cursor-pointer fill-gray-600/50 gray:fill-gray-600"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path></svg>
                                </button>
                              </label>
                              <p className="text-wrap text-xs text-text/60">Choose the format for call recordings.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-row-reverse gap-x-2">
                            <select id="audio-recording-format" value={audioRecordingFormat} onChange={e => setAudioRecordingFormat(e.target.value)} className="flex h-9 items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm border border-border text-text shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-foreground w-32">
                              <option value="WAV">WAV</option>
                              <option value="MP3">MP3</option>
                              <option value="FLAC">FLAC</option>
                            </select>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4 pr-2">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor="video-recording-enabled">Video Recording
                                <button type="button" className="ml-2">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="cursor-pointer fill-gray-600/50 gray:fill-gray-600"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path></svg>
                                </button>
                              </label>
                              <p className="text-wrap text-xs text-text/60">Enable or disable video recording during a web call. This will record the video of your user.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-row-reverse gap-x-2">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={videoRecordingEnabled}
                              data-state={videoRecordingEnabled ? 'checked' : 'unchecked'}
                              data-testid="video-recording-enabled-switch"
                              onClick={() => setVideoRecordingEnabled(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${videoRecordingEnabled ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-2 ring-gray-300 transition-transform ${videoRecordingEnabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="start-speaking-inline" title="Start Speaking Plan" description="This is the plan for when the assistant should start talking.">
                    <div className="m-[-1px] overflow-hidden">
                      <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                        <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-6 w-6 fill-icon"><path d="M232,136.66A104.12,104.12,0,1,1,119.34,24,8,8,0,0,1,120.66,40,88.12,88.12,0,1,0,216,135.34,8,8,0,0,1,232,136.66ZM120,72v56a8,8,0,0,0,8,8h56a8,8,0,0,0,0-16H136V72a8,8,0,0,0-16,0Zm40-24a12,12,0,1,0-12-12A12,12,0,0,0,160,48Zm36,24a12,12,0,1,0-12-12A12,12,0,0,0,196,72Zm24,36a12,12,0,1,0-12-12A12,12,0,0,0,220,108Z"></path></svg>
                          </div>
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="startSpeakingPlan.waitSeconds">Wait seconds</label>
                            <p className="text-wrap text-xs text-text/60">This is how long assistant waits before speaking.</p>
                          </div>
                        </div>
                        <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                          <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                            <span className="text-md text-text/60">{waitSeconds.toFixed(1)}</span>
                          </div>
                          <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                            <input type="range" id="waitSeconds" min={0} max={5} step={0.1} value={waitSeconds} onChange={e => setWaitSeconds(Number(e.target.value))} className="w-full" />
                            <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">5 (sec)</div></div>
                          </div>
                        </div>
                      </div>

                      <div className="h-[1px] w-full bg-border" />

                      <div className="space-y-2 flex flex-row items-center justify-between gap-2 py-4">
                        <div className="flex flex-row items-center justify-between gap-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-6 w-6 fill-icon"><path d="M192.5,171.47A88.34,88.34,0,0,0,224,101.93c-1-45.71-37.61-83.4-83.24-85.8A88,88,0,0,0,48,102L25.55,145.18c-.09.18-.18.36-.26.54a16,16,0,0,0,7.55,20.62l.25.11L56,176.94V208a16,16,0,0,0,16,16h48a8,8,0,0,0,0-16H72V171.81a8,8,0,0,0-4.67-7.28L40,152l23.07-44.34A7.9,7.9,0,0,0,64,104a72,72,0,0,1,56-70.21V49.38a24,24,0,1,0,16,0V32c1.3,0,2.6,0,3.9.1A72.26,72.26,0,0,1,203.84,80H184a8,8,0,0,0-6.15,2.88L152.34,113.5a24.06,24.06,0,1,0,12.28,10.25L187.75,96h19.79q.36,3.12.44,6.3a72.26,72.26,0,0,1-28.78,59.3,8,8,0,0,0-3.14,7.39l8,64a8,8,0,0,0,7.93,7,8.39,8.39,0,0,0,1-.06,8,8,0,0,0,6.95-8.93ZM128,80a8,8,0,1,1,8-8A8,8,0,0,1,128,80Zm16,64a8,8,0,1,1,8-8A8,8,0,0,1,144,144Z"></path></svg>
                          </div>
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor="startSpeakingPlan.smartEndpointing">Smart Endpointing</label>
                            <p className="text-wrap text-xs text-text/60">Enable for more accurate speech endpoint detection. LiveKit is only available in English.</p>
                          </div>
                        </div>
                        <button type="button" role="combobox" aria-controls="radix-:re7:" aria-expanded={false} aria-autocomplete="none" dir="ltr" data-state="closed" className="flex h-9 items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm ring-offset-background focus:border focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 border border-border text-text shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-32" data-testid="smart-endpointing-provider-select-trigger" id=":re6:-form-item" aria-describedby=":re6:-form-item-description" aria-invalid="false">
                          <div className="w-full truncate text-left" tabIndex={0} aria-label="Selected option label">{smartEndpointing}</div>
                          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50" aria-hidden="true"><path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                        </button>
                      </div>

                      <div className="h-[1px] w-full bg-border" />

                      <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 pr-2 lg:gap-4">
                        <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"></path></svg>
                          </div>
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="startSpeakingPlan.transcriptionEndpointingPlan.onPunctuationSeconds">On Punctuation Seconds</label>
                            <p className="text-wrap text-xs text-text/60">Minimum seconds to wait after transcription ending with punctuation.</p>
                          </div>
                        </div>
                        <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                          <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                            <span className="text-md text-text/60">{onPunctuationSeconds}</span>
                          </div>
                          <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                            <input type="range" id="onPunctuationSeconds" min={0} max={3} step={0.1} value={onPunctuationSeconds} onChange={e => setOnPunctuationSeconds(Number(e.target.value))} className="w-full" />
                            <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">3 (sec)</div></div>
                          </div>
                        </div>
                      </div>

                      <div className="h-[1px] w-full bg-border" />

                      <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 pr-2 lg:gap-4">
                        <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm88-24a8,8,0,0,0-8,8V82c-6.35-7.36-12.83-14.45-20.12-21.83a96,96,0,1,0-2,137.7,8,8,0,0,0-11-11.64A80,80,0,1,1,184.54,71.4C192.68,79.64,199.81,87.58,207,96H184a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V64A8,8,0,0,0,224,56Z"></path></svg>
                          </div>
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="startSpeakingPlan.transcriptionEndpointingPlan.onNoPunctuationSeconds">On No Punctuation Seconds</label>
                            <p className="text-wrap text-xs text-text/60">Minimum seconds to wait after transcription ending without punctuation.</p>
                          </div>
                        </div>
                        <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                          <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                            <span className="text-md text-text/60">{onNoPunctuationSeconds}</span>
                          </div>
                          <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                            <input type="range" id="onNoPunctuationSeconds" min={0} max={3} step={0.1} value={onNoPunctuationSeconds} onChange={e => setOnNoPunctuationSeconds(Number(e.target.value))} className="w-full" />
                            <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">3 (sec)</div></div>
                          </div>
                        </div>
                      </div>

                      <div className="h-[1px] w-full bg-border" />

                      <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 pr-2 lg:gap-4">
                        <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H147.31l26.35,26.34a8,8,0,0,1-11.32,11.32l-40-40A8,8,0,0,1,128,120h56A8,8,0,0,1,192,128Z"></path></svg>
                          </div>
                          <div>
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="startSpeakingPlan.transcriptionEndpointingPlan.onNumberSeconds">On Number Seconds</label>
                            <p className="text-wrap text-xs text-text/60">Minimum seconds to wait after transcription ending with a number.</p>
                          </div>
                        </div>
                        <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                          <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground">
                            <span className="text-md text-text/60">{onNumberSeconds}</span>
                          </div>
                          <div className="w-full flex-1 flex-col px-1 pb-2 pr-2 lg:mt-2 lg:py-2">
                            <input type="range" id="onNumberSeconds" min={0} max={3} step={0.1} value={onNumberSeconds} onChange={e => setOnNumberSeconds(Number(e.target.value))} className="w-full" />
                            <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">3 (sec)</div></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="voicemail-detection-inline" title="Voicemail Detection" description="Configure how the assistant detects and handles voicemail.">
                    <div className="m-[-1px] overflow-hidden px-4">
                      <div className="m-[-1px] overflow-hidden">
                        <div className="space-y-2 flex flex-row items-center justify-between gap-2 border-b py-4">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M200,72a56,56,0,0,0-39.14,96H95.14A56,56,0,1,0,56,184H200a56,56,0,0,0,0-112ZM16,128a40,40,0,1,1,40,40A40,40,0,0,1,16,128Zm184,40a40,40,0,1,1,40-40A40,40,0,0,1,200,168Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 flex flex-row items-center gap-x-2 text-sm text-text" htmlFor="voicemail-detection-provider" data-testid="voicemail-detection-provider-label">Voicemail Detection Provider
                                <button data-state="closed">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="cursor-pointer fill-gray-600/50 gray:fill-gray-600" data-testid="voicemail-detection-info-icon"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path></svg>
                                </button>
                              </label>
                              <p className="text-xs text-text/60" data-testid="voicemail-detection-provider-description">Vapi uses advanced AI for detection. Google/OpenAI use simpler models. Twilio uses traditional AMD.</p>
                            </div>
                          </div>
                          <select id="voicemail-select" value={voicemailProvider} onChange={e => setVoicemailProvider(e.target.value)} className="flex h-9 items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm ring-offset-background focus:border focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 border border-border text-text shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-40">
                            <option value="Off">Off</option>
                            <option value="Vapi">Vapi</option>
                            <option value="Google">Google</option>
                            <option value="Twilio">Twilio</option>
                            <option value="Custom">Custom</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="stop-speaking-inline" title="Stop Speaking Plan" description="This is the plan for when the assistant should stop talking.">
                    <div className="m-[-1px] overflow-hidden p-4">
                      <div className="m-[-1px] overflow-hidden">
                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M224,88H175.4l8.47-46.57a8,8,0,0,0-15.74-2.86l-9,49.43H111.4l8.47-46.57a8,8,0,0,0-15.74-2.86L95.14,88H48a8,8,0,0,0,0,16H92.23L83.5,152H32a8,8,0,0,0,0,16H80.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,80,224a8,8,0,0,0,7.86-6.57l9-49.43H144.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,144,224a8,8,0,0,0,7.86-6.57l9-49.43H208a8,8,0,0,0,0-16H163.77l8.73-48H224a8,8,0,0,0,0-16Zm-76.5,64H99.77l8.73-48h47.73Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="stopSpeakingPlan.numWords">Number of words</label>
                              <p className="text-wrap text-xs text-text/60">This is the number of words that the customer has to say before the assistant will stop talking.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{numWords}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="numWords" min={0} max={10} value={numWords} onChange={e => setNumWords(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0</div><div className="ml-auto">10</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM72,40H184V75.64L178.23,80H77.33L72,76Zm56,78L98.67,96h58.4Zm56,98H72V180l48-36v24a8,8,0,0,0,16,0V144.08l48,36.28Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="stopSpeakingPlan.voiceSeconds">Voice seconds</label>
                              <p className="text-wrap text-xs text-text/60">This is the seconds customer has to speak before the assistant stops talking.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{voiceSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="voiceSeconds" min={0} max={0.5} step={0.1} value={voiceSeconds} onChange={e => setVoiceSeconds(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">0.5 (sec)</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="stopSpeakingPlan.backoffSeconds">Back off seconds</label>
                              <p className="text-wrap text-xs text-text/60">This is the seconds to wait before the assistant will start talking again after being interrupted.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{backoffSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="backoffSeconds" min={0} max={10} value={backoffSeconds} onChange={e => setBackoffSeconds(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">10 (sec)</div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="call-timeout-inline" title="Call Timeout Settings" description="Configure when the assistant should end a call based on silence or duration.">
                    <div className="m-[-1px] overflow-hidden p-4">
                      <div className="m-[-1px] overflow-hidden">
                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M231.59,90.13h0C175.44,34,80.56,34,24.41,90.13c-20,20-21.92,49.49-4.69,71.71A16,16,0,0,0,32.35,168a15.8,15.8,0,0,0,5.75-1.08l49-17.37.29-.11a16,16,0,0,0,9.75-11.73l5.9-29.52a76.52,76.52,0,0,1,49.68-.11h0l6.21,29.75a16,16,0,0,0,9.72,11.59l.29.11,49,17.39a16,16,0,0,0,18.38-5.06C253.51,139.62,251.58,110.13,231.59,90.13ZM223.67,152l-.3-.12-48.82-17.33-6.21-29.74A16,16,0,0,0,158,93a92.56,92.56,0,0,0-60.34.13,16,16,0,0,0-10.32,12l-5.9,29.51L32.63,151.86c-.1,0-.17.13-.27.17-12.33-15.91-11-36.23,3.36-50.58,25-25,58.65-37.53,92.28-37.53s67.27,12.51,92.28,37.53C234.61,115.8,236,136.12,223.67,152Zm.32,48a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,200Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="silenceTimeoutSeconds">Silence Timeout</label>
                              <p className="text-wrap text-xs text-text/60">How long to wait before a call is automatically ended due to inactivity.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{silenceTimeoutSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="silenceTimeoutSeconds" min={10} max={3600} value={silenceTimeoutSeconds} onChange={e => setSilenceTimeoutSeconds(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">10 (sec)</div><div className="ml-auto">3600 (sec)</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="maxDurationSeconds">Maximum Duration</label>
                              <p className="text-wrap text-xs text-text/60">The maximum number of seconds a call will last.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{maxDurationSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="maxDurationSeconds" min={10} max={43200} value={maxDurationSeconds} onChange={e => setMaxDurationSeconds(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">10 (sec)</div><div className="ml-auto">43200 (sec)</div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="keypad-input-inline" title="Keypad Input Settings" description="Configure whether a user can input digits via the keypad, and when to process the input.">
                    <div className="m-[-1px] overflow-hidden p-4">
                      <div className="m-[-1px] overflow-hidden">
                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 pr-2 lg:gap-4">
                          <div className="flex flex-row items-center justify-between gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M80,48A16,16,0,1,1,64,32,16,16,0,0,1,80,48Zm48-16a16,16,0,1,0,16,16A16,16,0,0,0,128,32Zm64,32a16,16,0,1,0-16-16A16,16,0,0,0,192,64ZM64,88a16,16,0,1,0,16,16A16,16,0,0,0,64,88Zm64,0a16,16,0,1,0,16,16A16,16,0,0,0,128,88Zm64,0a16,16,0,1,0,16,16A16,16,0,0,0,192,88ZM64,144a16,16,0,1,0,16,16A16,16,0,0,0,64,144Zm64,0a16,16,0,1,0,16,16A16,16,0,0,0,128,144Zm0,56a16,16,0,1,0,16,16A16,16,0,0,0,128,200Zm64-56a16,16,0,1,0,16,16A16,16,0,0,0,192,144Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1 text-sm text-text" htmlFor=":rgj:-form-item" data-testid="keypad-input-enabled-label">Enable Keypad Input</label>
                              <p className="text-xs text-text/60" data-testid="keypad-input-enabled-description">Accept user input via the keypad</p>
                            </div>
                          </div>
                          <div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={enableDialKeypad}
                              data-state={enableDialKeypad ? 'checked' : 'unchecked'}
                              onClick={() => setEnableDialKeypad(s => !s)}
                              className={`border-1 peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-transparent shadow-md ring-2 ring-gray-700/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${enableDialKeypad ? 'bg-indigo-600 ring-indigo-600' : 'bg-gray-200'}`}
                              id=":rgj:-form-item"
                              aria-describedby=":rgj:-form-item-description"
                              aria-invalid="false"
                              data-testid="keypad-input-enabled-switch"
                            >
                              <span className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm shadow-black/60 ring-2 ring-gray-300 transition-transform ${enableDialKeypad ? 'translate-x-4' : 'translate-x-0.5'} gray:bg-gray-100 gray:ring-gray-600`} />
                            </button>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        {/* Timeout slider (disabled when keypad is off) */}
                        <div className={`space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 pr-2 lg:gap-4 ${!enableDialKeypad ? 'opacity-50' : ''}`}>
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM72,40H184V75.64L178.23,80H77.33L72,76Zm56,78L98.67,96h58.4Zm56,98H72V180l48-36v24a8,8,0,0,0,16,0V144.08l48,36.28Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="keypadInputPlan.timeoutSeconds">Timeout</label>
                              <p className="text-wrap text-xs text-text/60">The number of seconds to wait before processing the user's keypad input. Set to 0 to only wait for a delimiter.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-foreground"><span className="text-md text-text/60">{keypadTimeoutSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" id="keypadInputPlanTimeoutSeconds" min={0} max={10} value={keypadTimeoutSeconds} onChange={e => setKeypadTimeoutSeconds(Number(e.target.value))} className="w-full" disabled={!enableDialKeypad} />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">0 (sec)</div><div className="ml-auto">10 (sec)</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        {/* Delimiters */}
                        <div className={`space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-2 pr-2 lg:gap-4 ${!enableDialKeypad ? 'opacity-50' : ''}`}>
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M224,88H175.4l8.47-46.57a8,8,0,0,0-15.74-2.86l-9,49.43H111.4l8.47-46.57a8,8,0,0,0-15.74-2.86L95.14,88H48a8,8,0,0,0,0,16H92.23L83.5,152H32a8,8,0,0,0,0,16H80.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,80,224a8,8,0,0,0,7.86-6.57l9-49.43H144.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,144,224a8,8,0,0,0,7.86-6.57l9-49.43H208a8,8,0,0,0,0-16H163.77l8.73-48H224a8,8,0,0,0,0-16Zm-76.5,64H99.77l8.73-48h47.73Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="keypadInputPlan.delimiters">Delimiter</label>
                              <p className="text-wrap text-xs text-text/60">A character that will be used to determine when to process the user's keypad input. If both delimiter and timeout are set, the first to be reached will cause the input to be processed.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <div className="flex flex-col items-end gap-y-2">
                                <div className="flex flex-row items-center">
                                  <button type="button" role="checkbox" aria-checked={keypadDelimiterHash} onClick={() => setKeypadDelimiterHash(s => !s)} className={`peer h-4 w-4 shrink-0 rounded-sm shadow focus:border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${keypadDelimiterHash ? 'bg-indigo-600 text-white' : 'bg-foreground border border-border'}`} disabled={!enableDialKeypad} id="keypadInputPlan.delimiters.hash" data-testid="keypad-input-delimiter-hash-checkbox" aria-describedby=":rgn:-form-item-description" aria-invalid="false"></button>
                                  <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer pl-2 text-lg text-text" htmlFor="keypadInputPlan.delimiters.hash" data-testid="custom-voice-checkbox-label">#</label>
                                </div>
                                <div className="flex flex-row items-center">
                                  <button type="button" role="checkbox" aria-checked={keypadDelimiterStar} onClick={() => setKeypadDelimiterStar(s => !s)} className={`peer h-4 w-4 shrink-0 rounded-sm shadow focus:border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${keypadDelimiterStar ? 'bg-indigo-600 text-white' : 'bg-foreground border border-border'}`} disabled={!enableDialKeypad} id="keypadInputPlan.delimiters.star" data-testid="keypad-input-delimiter-star-checkbox" aria-describedby=":rgn:-form-item-description" aria-invalid="false"></button>
                                  <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer pl-2 text-lg text-text" htmlFor="keypadInputPlan.delimiters.star" data-testid="custom-voice-checkbox-label">*</label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>

                  <InlineCollapsible id="messaging-inline" title="Messaging" description="Message configuration for messages that are sent to and from the assistant.">
                    <div className="m-[-1px] overflow-hidden p-4">
                      <div className="mb-8 rounded-lg border border-gray-200 p-6 gray:border-gray-800">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900 gray:text-white">Server Settings</h3>
                        <div className="mb-4">
                          <label className="mb-2 block text-sm font-medium text-gray-700 gray:text-gray-300">Server URL</label>
                          <input
                            name="server.url"
                            placeholder="https://api.example.com/function"
                            value={serverUrl}
                            onChange={e => setServerUrl(e.target.value)}
                            className="w-full rounded-md border bg-white p-3 text-gray-900 placeholder-gray-500 gray:border-gray-700 gray:bg-background gray:text-white gray:placeholder-gray-500 border-gray-300 focus:border-teal-500 focus:ring-teal-500 gray:focus:border-teal-400 gray:focus:ring-teal-400"
                          />
                        </div>
                        <div className="mb-4">
                          <label className="mb-2 block text-sm font-medium text-gray-700 gray:text-gray-300">Timeout (seconds)</label>
                          <input
                            type="number"
                            name="server.timeoutSeconds"
                            placeholder="20"
                            min={1}
                            max={300}
                            value={serverTimeoutSeconds}
                            onChange={e => setServerTimeoutSeconds(Number(e.target.value))}
                            className="w-full rounded-md border bg-white p-3 text-gray-900 placeholder-gray-500 gray:border-gray-700 gray:bg-background gray:text-white gray:placeholder-gray-500 border-gray-300 focus:border-teal-500 focus:ring-teal-500 gray:focus:border-teal-400 gray:focus:ring-teal-400"
                          />
                        </div>
                      </div>

                      <div className="mb-8">
                        <div className="w-full" data-orientation="vertical">
                          <div className="border-transparent">
                            <h3 className="flex items-center justify-between text-sm font-medium text-text mb-2">Authorization</h3>
                            <div className="pb-4 pt-0">
                              <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="mb-1 text-sm font-medium text-text">Authentication Credential</h4>
                                    <p className="text-text-secondary text-xs">Select a custom credential to authenticate API requests</p>
                                  </div>
                                  <a className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80" href="/settings/integrations#custom-credentials">Add New Credential</a>
                                </div>
                                <div>
                                  <label className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block text-sm font-medium text-text">Credential</label>
                                  <select
                                    className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
                                    value={selectedCredential}
                                    onChange={e => setSelectedCredential(e.target.value)}
                                  >
                                    <option value="">No authentication</option>
                                    <option value="cred-1">Credential 1</option>
                                  </select>
                                </div>
                                <div className="bg-background-secondary rounded-lg border border-border p-4 text-center">
                                  <p className="mb-1 text-sm font-medium text-text">No custom credentials available</p>
                                  <p className="text-text-secondary mb-3 text-xs">Create a custom credential to authenticate your API requests</p>
                                  <a className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium shadow-sm" href="/settings/integrations#custom-credentials">Create Custom Credential</a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-8 rounded-lg border border-gray-200 p-6 gray:border-gray-800">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-gray-900 gray:text-white">HTTP Headers</h3>
                          <button className="inline-flex items-center gap-1 text-xs">Add Header</button>
                        </div>
                        <p className="mt-1 text-sm text-gray-500 gray:text-gray-400">Custom HTTP headers to include in API requests to your server</p>
                        <div className="mt-4 space-y-2">
                          {headersList.length === 0 ? (
                            <div className="rounded-md border border-dashed border-gray-300 bg-gray-50 p-4 text-center text-sm text-gray-500">No headers configured. Click "Add Header" to add your first header.</div>
                          ) : (
                            <ul>
                              {headersList.map((h, i) => (
                                <li key={i}>{h.key}: {h.value}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text">Client Messages</label>
                        <p className="pb-2 text-xs italic text-text/60">These are the messages that will be sent to the Client SDKs.</p>
                        <div className="relative" ref={clientMessagesRef}>
                          <button
                            type="button"
                            onClick={() => setShowClientMessagesDropdown(s => !s)}
                            className="w-full text-sm flex items-center justify-between rounded-md border border-border p-2 bg-background"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              {selectedClientMessages.length === 0 ? (
                                <span className="text-sm text-text/60">No messages selected</span>
                              ) : (
                                selectedClientMessages.map(m => (
                                  <span key={m} className="border px-2 py-0.5 text-xs font-semibold rounded-full border-primary bg-primary/70 text-white">{m}</span>
                                ))
                              )}
                            </div>
                            <div className="ml-2 text-xs text-muted-foreground">{selectedClientMessages.length} selected</div>
                          </button>

                          {showClientMessagesDropdown && (
                            <div className="absolute z-40 mt-2 w-full rounded-md border bg-white shadow-lg" style={{ maxHeight: 300 }}>
                              <div className="max-h-[300px] overflow-y-auto overflow-x-hidden p-1" role="listbox" aria-label="Client message options">
                                <div className="overflow-hidden p-1 text-text [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
                                  <div className="overflow-hidden">
                                    <div className="cmdk-group-items" role="group">
                                      {clientMessageOptions.map(opt => {
                                        const checked = selectedClientMessages.includes(opt.value) || (opt.value === '(select all)' && clientMessageOptions.filter(o => o.value !== '(select all)').every(o => selectedClientMessages.includes(o.value)));
                                        return (
                                          <div
                                            key={opt.value}
                                            role="option"
                                            aria-selected={checked}
                                            onClick={() => toggleClientMessage(opt.value)}
                                            className={`relative flex select-none items-center rounded-sm px-2 py-1.5 text-sm cursor-pointer ${checked ? 'bg-accent text-accent-foreground' : ''}`}
                                          >
                                            <div className={`mr-2 flex h-4 w-4 items-center justify-center rounded-sm border ${checked ? 'bg-primary text-white' : 'border-primary opacity-50'}`}>
                                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-4 w-4"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
                                            </div>
                                            <div>{opt.label}</div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                    <div className="-mx-1 h-px bg-border" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="py-6">
                          <div className="space-y-2 w-full">
                            <div className="flex items-start">
                              <div>
                                <p className="mb-1 text-sm font-medium text-text">Voicemail Message</p>
                                <p className="text-xs text-muted-foreground">This is the message that the assistant will say if the call is forwarded to voicemail.</p>
                              </div>
                            </div>
                            <input
                              name="voicemailMessage"
                              placeholder="Hey, can you please call back? Thanks!"
                              autoComplete="off"
                              value={voicemailMessage}
                              onChange={e => setVoicemailMessage(e.target.value)}
                              className="chakra-input css-ei6ugh w-full rounded-md border p-3"
                            />
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="py-6">
                          <div className="space-y-2 w-full">
                            <div className="flex items-start">
                              <div>
                                <p className="mb-1 text-sm font-medium text-text">End Call Message</p>
                                <p className="text-xs text-muted-foreground">This is the message that the assistant will say if the call is ended.</p>
                              </div>
                            </div>
                            <input
                              name="endCallMessage"
                              placeholder="Goodbye."
                              autoComplete="off"
                              value={endCallMessage}
                              onChange={e => setEndCallMessage(e.target.value)}
                              className="chakra-input css-ei6ugh w-full rounded-md border p-3"
                            />
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-border" />

                        <div className="space-y-2 w-full py-6">
                          <div className="space-y-0.5">
                            <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm text-text">Idle Messages</label>
                            <p className="text-xs text-text/60">Messages that the assistant will speak when the user hasn't responded.</p>
                          </div>
                          <div className="mt-2">
                            <button className="select-none whitespace-nowrap ring-1 ring-transparent text-sm font-bold group hover:border-border hover:shadow-sm hover:shadow-black/10 flex h-auto min-h-10 w-full items-center justify-between rounded-md border border-border p-1 text-text shadow-sm">Select idle messages</button>
                          </div>
                        </div>

                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M224,128a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM112,72H216a8,8,0,0,0,0-16H112a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM72,144a8,8,0,0,0,5.66-13.66L43.31,96,77.66,61.66A8,8,0,0,0,66.34,50.34l-40,40a8,8,0,0,0,0,11.32l40,40A8,8,0,0,0,72,144Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="messagePlan.idleMessageMaxSpokenCount">Max Idle Messages</label>
                              <p className="text-wrap text-xs text-text/60">Maximum number of times idle messages can be spoken during the call.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm"><span className="text-md text-text/60">{idleMessageMaxSpokenCount}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" min={1} max={10} value={idleMessageMaxSpokenCount} onChange={e => setIdleMessageMaxSpokenCount(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">1</div><div className="ml-auto">10</div></div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 flex w-full flex-1 flex-row items-center justify-between gap-2 py-2 pb-4 lg:gap-4">
                          <div className="flex w-3/5 flex-row items-center justify-start gap-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-500/10 gray:bg-neutral-800">
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5 fill-icon"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM72,40H184V75.64L178.23,80H77.33L72,76Zm56,78L98.67,96h58.4Zm56,98H72V180l48-36v24a8,8,0,0,0,16,0V144.08l48,36.28Z"></path></svg>
                            </div>
                            <div>
                              <label className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 -mb-2 mt-2 inline-flex w-full flex-1 items-center justify-between text-sm text-text lg:mb-0 lg:mt-0 lg:w-1/5 lg:min-w-[200px] lg:flex-none" htmlFor="messagePlan.idleTimeoutSeconds">Idle Timeout</label>
                              <p className="text-wrap text-xs text-text/60">Timeout in seconds before an idle message is spoken.</p>
                            </div>
                          </div>
                          <div className="flex w-2/5 flex-col gap-2 sm:flex-row-reverse">
                            <div className="ml-auto flex min-w-[69px] items-center justify-center rounded-xl border border-border font-mono text-lg text-primary shadow-sm"><span className="text-md text-text/60">{idleTimeoutSeconds}</span></div>
                            <div className="w-full flex-1 flex-col px-1 pb-2 lg:mt-2 lg:py-2">
                              <input type="range" min={5} max={60} step={0.5} value={idleTimeoutSeconds} onChange={e => setIdleTimeoutSeconds(Number(e.target.value))} className="w-full" />
                              <div className="flex justify-between pt-2 text-xs text-muted-foreground"><div className="mr-auto">5 (sec)</div><div className="ml-auto">60 (sec)</div></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InlineCollapsible>
                </div>
              </CollapsibleSection>
            </div>
            <div ref={complianceRef} id="compliance-tab-content" data-testid="compliance-tab-content" className="flex flex-col" role="tabpanel" aria-labelledby="assistant-tab-compliance">
              <div className="my-[42px] flex h-[1px] w-full bg-border">
                <div className="flex flex-row items-center bg-white gray:bg-background">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="relative fill-icon/50"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z"></path></svg>
                  <span className="font-menlo px-2 text-[12px] text-[#777B84]">COMPLIANCE</span>
                </div>
              </div>

              <div className="flex flex-col gap-y-6">
                <div className="flex flex-col rounded-md border border-border">
                  <div data-state="open" id="collapsible-recording-consent-content">
                    <button
                      type="button"
                      aria-controls="collapsible-recording-consent-content"
                      aria-expanded={isEnterpriseAccount}
                      data-state={isEnterpriseAccount ? 'open' : 'delayed-open'}
                      disabled={!isEnterpriseAccount}
                      aria-describedby="radix-:r4f:"
                      className={`group flex w-full flex-row items-center justify-between border-b bg-secondary p-4 rounded-t-md ${!isEnterpriseAccount ? 'cursor-not-allowed opacity-50' : ''}`}
                    >
                      <div className="flex flex-col items-start">
                        <div className="flex flex-row items-center">
                          <h2 className="text-lg font-medium text-text" data-testid="recording-consent-header">Recording Consent Plan</h2>
                          <div className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all duration-150 ease-in-out group bg-primary/20 shadow hover:!bg-primary/50 rounded-full border border-primary/50 hover:bg-primary/80 cursor-crosshair hover:scale-[0.98] ml-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256" className="mr-1"><path d="M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0L85.91,128.74l-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80ZM128,40a12,12,0,1,1-12,12A12,12,0,0,1,128,40ZM24,80A12,12,0,1,1,36,92,12,12,0,0,1,24,80ZM193.22,192H62.78L48.86,108.52,81.79,149A8,8,0,0,0,88,152a7.83,7.83,0,0,0,1.08-.07,8,8,0,0,0,6.26-4.74l29.3-67.4a27,27,0,0,0,6.72,0l29.3,67.4a8,8,0,0,0,6.26,4.74A7.83,7.83,0,0,0,168,152a8,8,0,0,0,6.21-3l32.93-40.52ZM220,92a12,12,0,1,1,12-12A12,12,0,0,1,220,92Z"></path></svg>
                            Enterprise
                          </div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="ml-2 cursor-pointer fill-icon/50 opacity-0 transition-opacity group-hover:opacity-100"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23Z"></path></svg>
                        </div>
                        <p className="text-left text-xs text-text/60">Ask for consent at the start of the call without storing recordings, logs or transcripts until the user consents.</p>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className={`transform transition-transform duration-200 ${isEnterpriseAccount ? '' : '-rotate-180'}`}><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    </button>

                    <div data-state={isEnterpriseAccount ? 'open' : 'open'} id="radix-:r4e:" className="overflow-hidden" style={{ '--radix-collapsible-content-height': '216px' } as React.CSSProperties}>
                      <div className="p-4">
                        <div className="flex items-center justify-center py-8">
                          <div className="text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 256 256" className="mx-auto mb-4 fill-icon/30"><path d="M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0L85.91,128.74l-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80ZM128,40a12,12,0,1,1-12,12A12,12,0,0,1,128,40Z"></path></svg>
                            <h3 className="mb-2 text-lg font-medium text-text">Enterprise Feature</h3>
                            <p className="text-sm text-text/60">Recording Consent Plan is available for Enterprise accounts only.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compliance settings removed per request */}
              </div>
            </div>
            <div ref={widgetRef} id="widget-tab-content" data-testid="widget-tab-content" className="flex flex-col" role="tabpanel" aria-labelledby="assistant-tab-widget">
              <div className="my-[42px] flex h-[1px] w-full bg-border">
                <div className="flex flex-row items-center bg-white gray:bg-background">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="relative fill-icon/50"><path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"></path></svg>
                  <span className="font-menlo px-2 text-[12px] text-[#777B84]">WIDGET</span>
                </div>
              </div>

              <div className="flex flex-col gap-y-6">
                <div className="flex flex-col rounded-md border border-border">
                  <div data-state="open" id="collapsible-widget-embed-content">
                    <button type="button" aria-controls="collapsible-widget-embed-content" aria-expanded={true} data-state="open" className="group flex w-full flex-row items-center justify-between border-b bg-secondary p-4 rounded-t-md">
                      <div className="flex flex-col items-start">
                        <div className="flex flex-row items-center">
                          <h2 className="text-lg font-medium text-text" data-testid="widget-embed-header">Widget</h2>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="ml-2 cursor-pointer fill-icon/50 opacity-0 transition-opacity group-hover:opacity-100"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23Z"></path></svg>
                        </div>
                        <p className="text-left text-xs text-text/60">Add this conversational widget to your website. Visitors can talk or chat with your AI assistant directly from any page.</p>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="transform transition-transform duration-200 -rotate-180"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
                    </button>

                    <div data-state="open" id="radix-:r4g:" className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown" style={{ '--radix-collapsible-content-height': '240px', '--radix-collapsible-content-width': '796px' } as React.CSSProperties}>
                      <div className="px-4 py-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-medium text-text">Embed Code</h3>
                            <div className="flex items-center gap-2">
                              <button className="w-full select-none justify-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out group hover:bg-accent hover:text-accent-foreground active:scale-[1] flex h-8 items-center gap-2 rounded-lg px-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="fill-icon/50"><path d="M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z"></path></svg>
                                <span onClick={() => navigate('/agents/widget-playground')}>Customize</span>
                              </button>
                              <button className="w-full select-none justify-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out group hover:bg-accent hover:text-accent-foreground active:scale-[1] flex h-8 items-center gap-2 rounded-lg px-3 text-muted-foreground">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="fill-icon/50"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"></path></svg>
                                Copy
                              </button>
                            </div>
                          </div>
                          <textarea readOnly className="max-h-40 min-h-16 w-full resize-y rounded-md border border-border bg-muted/30 p-2 font-mono text-sm text-text/80 focus:outline-none focus:ring-2 focus:ring-primary/20" rows={6} style={{ resize: 'vertical' }}>
{`<vapi-widget assistant-id="ddcc22f7-bebc-46e4-82a4-376a42b8c2f0" public-key="5ce53071-61c7-4540-bffe-068b11ce1223"></vapi-widget>

<script
  src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"
  async
  type="text/javascript"
></script>`}
                          </textarea>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              ref={structuredRef}
              id="structured-outputs-tab-content"
              data-testid="structured-outputs-tab-content"
              className="flex flex-col"
              role="tabpanel"
              aria-labelledby="assistant-tab-structured-outputs"
            >
              <div className="my-[42px] flex h-[1px] w-full bg-border">
                <div className="flex flex-row items-center bg-white dark:bg-background">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="relative fill-icon/50">
                    <path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" />
                  </svg>
                  <span className="font-menlo px-2 text-[12px] text-[#777B84]">STRUCTURED OUTPUTS</span>
                </div>
              </div>

              <div className="flex flex-col gap-y-6">
                <div className="mb-20 flex flex-col rounded-md border border-border">
                  <div data-state="open" id="collapsible-structured-outputs-list-content">
                    <button
                      type="button"
                      aria-controls="collapsible-structured-outputs-list-content"
                      aria-expanded={true}
                      data-state="open"
                      className="group flex w-full flex-row items-center justify-between border-b bg-secondary p-4 rounded-t-md"
                    >
                      <div className="flex flex-col items-start">
                        <div className="flex flex-row items-center gap-2">
                          <h2 className="text-lg font-medium text-text" data-testid="structured-outputs-list-header">Active Structured Outputs</h2>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" className="ml-2 cursor-pointer fill-icon/50 opacity-0 transition-opacity group-hover:opacity-100"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z" /></svg>
                        </div>
                        <p className="text-left text-xs text-text/60">Automatically extract specific data from conversations after each call</p>
                      </div>

                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true" className="transform transition-transform duration-200 -rotate-180"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" /></svg>
                    </button>

                    <div
                      data-state="open"
                      id="radix-:rf8:"
                      className="overflow-hidden"
                      style={{ '--radix-collapsible-content-height': '330.13336181640625px', '--radix-collapsible-content-width': '1236.800048828125px' } as React.CSSProperties}
                    >
                      <div className="space-y-4 px-4 py-6">
                        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border bg-background/50 px-8 py-12">
                          <div className="flex flex-col items-center gap-2 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256" className="mb-2 fill-text/20"><path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" /></svg>
                            <p className="text-sm font-medium text-text">No structured outputs attached yet</p>
                            <p className="max-w-md text-xs text-text/60">Structured outputs automatically extract specific information from conversations after each call. Define your data requirements using JSON Schema to capture customer details, appointments, orders, and more.</p>
                          </div>

                          <button onClick={() => navigate('/agents/structured-output/new')} className="inline-flex select-none items-center justify-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 transition-all duration-150 ease-in-out active:scale-[0.98] group rounded-lg border border-border/50 hover:bg-secondary/50 hover:border-border hover:shadow-sm hover:shadow-black/10 text-text/50 hover:text-text h-9 px-3 mt-2 w-fit">
                            <span className="mr-2 items-center">
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" /></svg>
                            </span>
                            Add Structured Output
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end px-6 pb-6">
            <button
              type="button"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => {/* submit / save action */}}
            >
              Save
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}