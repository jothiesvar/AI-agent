
import { useState, useEffect } from 'react';
import { PlusIcon, SearchIcon, FilterIcon, GridIcon, ListIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { AgentCard } from '../components/agents/AgentCard';
import { AgentList } from '../components/agents/AgentList';
// import { Select } from '../components/ui/Select';
import { agents } from '../data/agents';



// CollapsibleSection component for modal sections
type SectionKeys = 'model' | 'voice' | 'transcriber' | 'tools' | 'analysis';
type OpenSectionsState = {
  model: boolean;
  voice: boolean;
  transcriber: boolean;
  tools: boolean;
  analysis: boolean;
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
  const [openSections, setOpenSections] = useState({ model: true, voice: false, transcriber: false, tools: false, analysis: false });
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
      setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false });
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
      setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false });
    }
  }, [isFormVisible, modalMode, editingAgent]);

  // --- Modal open handlers ---
  const handleCreateAgent = () => {
    setModalMode('create');
    setEditingAgent(null);
    setFormVisible(true);
  setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false });
    // Reset all modal field states here (see below)
  };
  const handleEditAgent = (agent: Agent) => {
    setModalMode('edit');
    setEditingAgent(agent);
    setFormVisible(true);
  setOpenSections({ model: true, voice: false, transcriber: false, tools: false, analysis: false });
    // Pre-fill all modal field states from agent here (see below)
  };

  // --- Pass handleEditAgent to AgentCard ---
  // ...existing code...
  // In AgentCard usage:
  // <AgentCard key={agent.id} agent={agent} onEdit={handleEditAgent} />

  // --- Modal logic (see below for full modal refactor) ---
  // ...existing code...
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Agents</h1>
        <button
          className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm flex items-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          onClick={handleCreateAgent}
        >
          <PlusIcon size={16} className="mr-1" />
          Create Agent
        </button>
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input type="search" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Search agents..." />
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex rounded-md border border-gray-300 overflow-hidden">
              <button className={`p-2 ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`} onClick={() => setViewMode('grid')}>
                <GridIcon size={20} />
              </button>
              <button className={`p-2 ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`} onClick={() => setViewMode('list')}>
                <ListIcon size={20} />
              </button>
            </div>
            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm flex items-center hover:bg-gray-50">
              <FilterIcon size={16} className="mr-1 text-gray-500" />
              Filter
            </button>
             <div className="relative">
               <select
                 className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 pr-10"
                 style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
                 value={filterType}
                 onChange={e => setFilterType(e.target.value)}
               >
                 <option>All Types</option>
                 <option>Support</option>
                 <option>Sales</option>
                 <option>Marketing</option>
                 <option>Onboarding</option>
               </select>
               <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 flex items-center h-5">
                 <ChevronDownIcon size={18} className="text-gray-400" />
               </div>
             </div>
             <div className="relative">
               <select
                 className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 pr-10"
                 style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
                 value={filterStatus}
                 onChange={e => setFilterStatus(e.target.value)}
               >
                 <option>All Statuses</option>
                 <option>Active</option>
                 <option>Inactive</option>
                 <option>Testing</option>
               </select>
               <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 flex items-center h-5">
                 <ChevronDownIcon size={18} className="text-gray-400" />
               </div>
             </div>
          </div>
        </div>
      </div>
      {/* Filter agents by type and status */}
      {viewMode === 'grid' ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents
            .filter(agent =>
              (filterType === 'All Types' || agent.type === filterType) &&
              (filterStatus === 'All Statuses' || agent.status === filterStatus)
            )
            .map(agent => <AgentCard key={agent.id} agent={agent} onEdit={handleEditAgent} />)}
        </div> : <div className="bg-white rounded-lg shadow overflow-hidden">
          <AgentList agents={agents.filter(agent =>
            (filterType === 'All Types' || agent.type === filterType) &&
            (filterStatus === 'All Statuses' || agent.status === filterStatus)
          )} />
        </div>}
      {isFormVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-lg shadow-lg flex flex-col">
            <button
              type="button"
              aria-label="Close"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold focus:outline-none z-10"
              onClick={() => setFormVisible(false)}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-gray-900 px-8 pt-8 pb-4">Create Agent</h2>
            <div className="overflow-y-auto px-8 pb-8" style={{ maxHeight: '70vh' }}>
              {/* Collapsible Sections */}
              <CollapsibleSection label="Model" sectionKey="model" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <CollapsibleSection label="Voice" sectionKey="voice" openSections={openSections} setOpenSections={setOpenSections}>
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
                  <div className="col-span-2 mt-2">
                    <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Advanced Configuration</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Background Sound</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10" defaultValue="Default">
                      <option value="Default">Default</option>
                      <option value="None">None</option>
                      <option value="Custom">Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Background Sound URL</label>
                    <input type="url" className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3" placeholder="https://example.com/sound.mp3" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Input Max Characters</label>
                    <input type="number" className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3" min="0" max="1000" defaultValue="200" />
                  </div>
                  <div className="col-span-2 mt-2 relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Punctuation Boundaries</label>
                    <div className="text-xs text-gray-500 mb-1">
                      These are the punctuations that are considered valid boundaries or delimiters. This helps decides the chunks that are sent to the voice provider for the voice generation as the LLM tokens are streaming in.
                    </div>
                    <div className="flex">
                      <button
                        type="button"
                        className="inline-flex select-none items-center whitespace-nowrap ring-1 ring-transparent text-sm font-bold disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] group rounded-lg hover:border-border hover:shadow-sm hover:shadow-black/10 text-gray-500 hover:text-gray-700 px-4 shadow-sm shadow-black/10 transition-all duration-150 ease-in-out hover:bg-gray-100 relative h-auto min-h-8 w-full flex-wrap justify-start gap-1 text-wrap border border-gray-300 py-2 pl-2 pr-12 focus:ring-1 focus:ring-indigo-500"
                        aria-haspopup="menu"
                        aria-expanded={showPunctMenu}
                        aria-describedby="punctuation-boundaries-desc"
                        aria-invalid="false"
                        name="voice.inputPunctuationBoundaries"
                        onClick={() => setShowPunctMenu(v => !v)}
                      >
                        <span className={selectedPunct.length === 0 ? "text-gray-400" : "text-gray-700"}>
                          {selectedPunct.length === 0 ? 'No Punctuation Boundaries Added' : selectedPunct.join(' ')}
                        </span>
                        <ChevronDownIcon size={20} className="absolute right-2 top-1/2 ml-2 h-4 w-4 shrink-0 -translate-y-2 opacity-50" />
                      </button>
                      {showPunctMenu && (
                        <div
                          className="z-50 min-w-[8rem] border border-white/10 bg-white text-gray-900 shadow-xl shadow-black/30 rounded-sm absolute left-0 top-full mt-1 w-full"
                          style={{ maxHeight: 240, overflowY: 'auto' }}
                          tabIndex={-1}
                          role="menu"
                          aria-orientation="vertical"
                        >
                          {punctuationOptions.map((punct, idx) => (
                            <div
                              key={punct}
                              role="menuitemcheckbox"
                              aria-checked={selectedPunct.includes(punct)}
                              className={`relative flex select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors cursor-pointer ${selectedPunct.includes(punct) ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'}`}
                              tabIndex={-1}
                              onClick={() => {
                                setSelectedPunct(sel => sel.includes(punct)
                                  ? sel.filter(p => p !== punct)
                                  : [...sel, punct]);
                              }}
                            >
                              <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                                {selectedPunct.includes(punct) && (
                                  <span className="inline-block w-2 h-2 bg-indigo-600 rounded-full"></span>
                                )}
                              </span>
                              {punct}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CollapsibleSection>
              <CollapsibleSection label="Transcriber" sectionKey="transcriber" openSections={openSections} setOpenSections={setOpenSections}>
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
                    <div className="flex flex-1 flex-row">
                      <div className="w-full space-y-1">
                        <label className="font-medium ml-1 text-sm text-gray-700" htmlFor="transcriber-language">Language</label>
                        <button type="button" role="combobox" aria-expanded="false" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm border border-gray-300 text-gray-900 shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2" id="transcriber-language">
                          <span>En</span>
                          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50"><path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                        </button>
                        <p className="pt-2 text-xs leading-relaxed text-gray-400">Pro tip: If you want to support both English and Spanish, you can set the language to <b>multi</b> and use <b>ElevenLabs Turbo 2.5</b> in the <b>Voice</b> tab.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col space-y-1 px-2 py-4">
                    <label className="font-medium ml-1 text-sm text-gray-700" htmlFor="transcriber-model">Model</label>
                    <button type="button" role="combobox" aria-expanded="false" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md bg-transparent px-3 py-2 text-sm border border-gray-300 text-gray-900 shadow-sm shadow-black/10 transition-colors duration-150 ease-in-out hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2" id="transcriber-model">
                      <span>Nova 2</span>
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-50"><path d="M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                    </button>
                  </div>
                  <div className="h-px w-full bg-gray-200"></div>
                  <div className="space-y-2 flex flex-row items-center justify-between gap-2 px-2 py-4">
                    <div className="flex flex-row items-center justify-start gap-x-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100">
                        {/* Denoising icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-6 w-6"><path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"></path></svg>
                      </div>
                      <div>
                        <label className="font-medium mb-1 text-sm text-gray-700" htmlFor="background-denoising">Background Denoising Enabled</label>
                        <p className="text-xs text-gray-400">Filter background noise while the user is talking.</p>
                      </div>
                    </div>
                    <div className="flex items-center relative cursor-pointer" onClick={() => setDenoisingEnabled(v => !v)}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={denoisingEnabled}
                        onChange={e => setDenoisingEnabled(e.target.checked)}
                        tabIndex={-1}
                      />
                      <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${denoisingEnabled ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                      <div className="absolute left-0 top-0 w-10 h-5 pointer-events-none">
                        <div className={`w-4 h-4 bg-white border border-gray-300 rounded-full shadow transition-transform duration-200 transform mt-0.5 ml-0.5 ${denoisingEnabled ? 'translate-x-5' : ''}`}></div>
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-gray-200"></div>
                  <div className="flex flex-col gap-2 px-2 py-4">
                    <div className="flex flex-row items-start gap-x-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 mt-1">
                        {/* Confidence icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path></svg>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <label className="font-medium text-sm text-gray-700" htmlFor="confidence-threshold">Confidence Threshold</label>
                        <p className="text-xs text-gray-400 leading-tight">Transcripts with a confidence score below this threshold will be filtered out.</p>
                        <div className="flex items-center gap-4 pl-8 mt-4">
                          <div className="flex-1 flex flex-col" id="confidence-threshold" aria-describedby="confidence-threshold-desc" aria-invalid="false">
                            <span dir="ltr" data-orientation="horizontal" aria-disabled="false" className="relative flex w-full touch-none select-none items-center cursor-pointer" style={{ minWidth: 80 }}>
                              <span data-orientation="horizontal" className="relative h-1 w-full grow overflow-hidden rounded-full bg-indigo-200">
                                <span data-orientation="horizontal" className="absolute h-full bg-indigo-500" style={{ left: 0, right: `${100 - confidence * 100}%` }}></span>
                              </span>
                              <span style={{ position: 'absolute', left: `calc(${confidence * 100}% + 1.6px)` }}>
                                <span
                                  role="slider"
                                  aria-valuemin={0}
                                  aria-valuemax={1}
                                  aria-orientation="horizontal"
                                  tabIndex={0}
                                  className="block h-4 w-4 rounded-full border border-indigo-300 bg-white shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
                                  aria-valuenow={confidence}
                                  style={{ cursor: 'pointer' }}
                                  onMouseDown={e => {
                                    const slider = e.currentTarget.parentElement?.parentElement;
                                    if (!slider) return;
                                    const onMove = (moveEvent: MouseEvent) => {
                                      const rect = slider.getBoundingClientRect();
                                      let percent = (moveEvent.clientX - rect.left) / rect.width;
                                      percent = Math.max(0, Math.min(1, percent));
                                      setConfidence(Number(percent.toFixed(2)));
                                    };
                                    const onUp = () => {
                                      window.removeEventListener('mousemove', onMove);
                                      window.removeEventListener('mouseup', onUp);
                                    };
                                    window.addEventListener('mousemove', onMove);
                                    window.addEventListener('mouseup', onUp);
                                  }}
                                ></span>
                              </span>
                            </span>
                            <div className="flex justify-between pt-2 text-xs text-gray-400">
                              <div className="mr-auto">0</div>
                              <div className="ml-auto">1.0</div>
                            </div>
                          </div>
                          <input
                            type="number"
                            step={0.01}
                            min={0}
                            max={1}
                            data-testid="confidence-threshold-number-input"
                            className="flex h-9 rounded-md text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[hsl(240,5%,50%)] outline-none focus-visible:ring-1 ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 shadow-sm shadow-black/10 transition-all duration-150 ease-in-out border bg-transparent px-3 py-1 w-20 text-center border-gray-300 appearance-none [appearance:textfield]"
                            style={{ MozAppearance: 'textfield' }}
                            value={confidence}
                            onChange={e => setConfidence(Number(e.target.value))}
                          />
                          <style>{`
                            input[type=number]::-webkit-inner-spin-button,
                            input[type=number]::-webkit-outer-spin-button {
                              -webkit-appearance: none;
                              margin: 0;
                            }
                          `}</style>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-gray-200"></div>
                  <div className="space-y-2 flex flex-row items-center justify-between gap-2 px-2 py-4">
                    <div className="flex flex-row items-center justify-start gap-x-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100">
                        {/* Numerals icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5"><path d="M216,152H168V104h48a8,8,0,0,0,0-16H168V40a8,8,0,0,0-16,0V88H104V40a8,8,0,0,0-16,0V88H40a8,8,0,0,0,0,16H88v48H40a8,8,0,0,0,0,16H88v48a8,8,0,0,0,16,0V168h48v48a8,8,0,0,0,16,0V168h48a8,8,0,0,0,0-16Zm-112,0V104h48v48Z"></path></svg>
                      </div>
                      <div>
                        <label className="font-medium mb-1 text-sm text-gray-700" htmlFor="use-numerals">Use Numerals</label>
                        <p className="text-xs text-gray-400">Convert numbers from words to digits in transcription.</p>
                      </div>
                    </div>
                    <div className="flex items-center relative cursor-pointer" onClick={() => setUseNumerals(v => !v)}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={useNumerals}
                        onChange={e => setUseNumerals(e.target.checked)}
                        tabIndex={-1}
                      />
                      <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${useNumerals ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                      <div className="absolute left-0 top-0 w-10 h-5 pointer-events-none">
                        <div className={`w-4 h-4 bg-white border border-gray-300 rounded-full shadow transition-transform duration-200 transform mt-0.5 ml-0.5 ${useNumerals ? 'translate-x-5' : ''}`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CollapsibleSection>
              <CollapsibleSection label="Tools" sectionKey="tools" openSections={openSections} setOpenSections={setOpenSections}>
                <div className="space-y-6">
                  {/* Tools Info */}
                  <div>
                    <p className="text-sm text-gray-700 mb-2">Tools enable voicebots to perform actions during calls. Add tools from the Tools Library to connect with Make.com or GHL workflows, or create custom tools with your backend.</p>
                    <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-md px-4 py-2 mb-3">
                      <span className="font-medium">Note:</span> Tools have different Request and Response format as compared to Functions. Check our <a href="#" className="underline">tools guide</a> for more details
                    </div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Tools</label>
                    <select className="block w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 py-2 pl-3 pr-10">
                      <option value="">Select Tools</option>
                      <option value="make">Make.com</option>
                      <option value="ghl">GHL</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>

                  {/* Predefined Functions Section */}
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800">Predefined Functions</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">We’ve pre-built functions for common use cases. You can enable them and configure them below.</p>
                    <div className="space-y-4">
                      {/* Enable End Call Function */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <span className="block font-medium text-gray-700">Enable End Call Function</span>
                          <p className="text-xs text-gray-400">This will allow the assistant to end the call from its side. <span className="italic">(Best for get-d and bigger models.)</span> <a href="#" className="underline">Read More</a></p>
                        </div>
                        <div className="flex items-center relative cursor-pointer" onClick={() => setEnableEndCall(v => !v)}>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={enableEndCall}
                            onChange={e => setEnableEndCall(e.target.checked)}
                            tabIndex={-1}
                          />
                          <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${enableEndCall ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                          <div className="absolute left-0 top-0 w-10 h-5 pointer-events-none">
                            <div className={`w-4 h-4 bg-white border border-gray-300 rounded-full shadow transition-transform duration-200 transform mt-0.5 ml-0.5 ${enableEndCall ? 'translate-x-5' : ''}`}></div>
                          </div>
                        </div>
                      </div>
                      {/* Dial Keypad */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <span className="block font-medium text-gray-700">Dial Keypad</span>
                          <p className="text-xs text-gray-400">This sets whether the assistant can dial digits on the keypad. <a href="#" className="underline">Read More</a></p>
                        </div>
                        <div className="flex items-center relative cursor-pointer" onClick={() => setEnableDialKeypad(v => !v)}>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={enableDialKeypad}
                            onChange={e => setEnableDialKeypad(e.target.checked)}
                            tabIndex={-1}
                          />
                          <div className={`w-10 h-5 rounded-full transition-colors duration-200 ${enableDialKeypad ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                          <div className="absolute left-0 top-0 w-10 h-5 pointer-events-none">
                            <div className={`w-4 h-4 bg-white border border-gray-300 rounded-full shadow transition-transform duration-200 transform mt-0.5 ml-0.5 ${enableDialKeypad ? 'translate-x-5' : ''}`}></div>
                          </div>
                        </div>
                      </div>
                      {/* Forwarding Phone Number */}
                      <div className="flex items-center gap-2">
                        {/* Country code dropdown */}
                        <div className="relative w-70" style={{ minWidth: 0 }}>
                          <button
                            type="button"
                            className="flex items-center border border-gray-300 rounded-md bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 w-70 h-9"
                            onClick={() => setCountryDropdownOpen(v => !v)}
                            style={{ minWidth: 0 }}
                          >
                            <span className="text-lg mr-1">{selectedCountry.flag}</span>
                            <span className="text-xs text-gray-700 mr-1">{selectedCountry.code}</span>
                            <svg className="w-4 h-4 ml-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                          </button>
                          {countryDropdownOpen && (
                            <div className="absolute z-10 mt-1 w-200 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
                              <input
                                type="text"
                                className="w-full px-2 py-1 border-b border-gray-200 text-sm focus:outline-none"
                                placeholder="Search country..."
                                value={countrySearch}
                                onChange={e => setCountrySearch(e.target.value)}
                                autoFocus
                              />
                              <ul className="max-h-48 overflow-auto">
                                {countryList.filter(c =>
                                  c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                                  c.code.includes(countrySearch)
                                ).length === 0 && (
                                  <li className="px-3 py-2 text-xs text-gray-400">No results</li>
                                )}
                                {countryList.filter(c =>
                                  c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
                                  c.code.includes(countrySearch)
                                ).map(c => (
                                  <li
                                    key={c.code}
                                    className="flex items-center px-3 py-2 cursor-pointer hover:bg-indigo-50"
                                    onClick={() => {
                                      setSelectedCountry(c);
                                      setCountryDropdownOpen(false);
                                      setCountrySearch('');
                                    }}
                                  >
                                    <span className="text-lg mr-2">{c.flag}</span>
                                    <span className="text-xs text-gray-700 mr-2">{c.name}</span>
                                    <span className="text-xs text-gray-500">{c.code}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <input type="text" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Forwarding Phone Number" defaultValue="4257623355" />
                      </div>
                    </div>
                  </div>

                  {/* Custom Functions Section */}
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800">Custom Functions</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">Define your custom functions here to enhance your assistant’s capabilities. You can use your own code or tools like Pipedream or Make for the setup.</p>
                    <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-xs rounded-md px-4 py-2 mb-3">
                      <span className="font-medium">Note:</span> Functions are the same as tools, except they follow <span className="font-semibold">other syntax as per the OpenAI Spec</span>. Check our <a href="#" className="underline">functions guide</a> for more details.
                    </div>
                    <button className="w-full bg-gray-200 text-gray-400 font-medium py-2 px-4 rounded-md cursor-not-allowed" disabled>
                      Create a new function
                    </button>
                  </div>
                </div>
              </CollapsibleSection>
              <CollapsibleSection label="Analysis" sectionKey="analysis" openSections={openSections} setOpenSections={setOpenSections}>
                {/* Analysis fields will go here */}
                <></>
              </CollapsibleSection>
            </div>
            <div className="flex justify-end px-8 pb-8">
              <button
                type="button"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={() => {/* handle submit logic here */}}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>;
}