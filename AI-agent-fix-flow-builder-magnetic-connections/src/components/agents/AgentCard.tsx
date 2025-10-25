// ...existing code...
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreHorizontalIcon, PlayIcon, PauseIcon, EditIcon, BarChart2Icon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { FlowCanvas } from '../flow/FlowCanvas';
// import { Select } from '../ui/Select';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
// ...existing code...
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
}

interface AgentCardProps {
  agent: Agent;
  onEdit?: (agent: Agent) => void;
}

export function AgentCard({ agent, onEdit }: AgentCardProps) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  // Close menu on click outside
  useEffect(() => {
    if (!showMenu) return;
    const handleClick = () => setShowMenu(false);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showMenu]);
  const [showReport, setShowReport] = useState(false);
  // Remove local showEdit state, use parent modal
  // const [showFlowPreview, setShowFlowPreview] = useState(false);
  // Local status state for toggling pause/play
  const [localStatus, setLocalStatus] = useState(agent.status);

  // Close modals on Escape key (only for showReport now)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showReport) setShowReport(false);
      }
    };
    if (showReport) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [showReport]);

  // Edit modal logic moved to parent

  // For demo, assume a total of 2000 conversations for the donut chart
  const totalConversations = Math.max(agent.conversations, 2000);
  const data = [
    { name: 'Conversations Done', value: agent.conversations },
    { name: 'Remaining', value: totalConversations - agent.conversations }
  ];
  const COLORS = ['#6366f1', '#e5e7eb'];
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div className="flex items-center">
            <div className="w-12 h-12 min-w-[3rem] min-h-[3rem] max-w-[3rem] max-h-[3rem] bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-medium text-lg mr-3 p-2">
              {agent.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {agent.name}
              </h3>
              <p className="text-sm text-gray-500">{agent.type}</p>
            </div>
          </div>
          <div className="dropdown relative">
            <button
              className="p-1 rounded-full hover:bg-gray-100"
              onClick={e => {
                e.stopPropagation();
                setShowMenu((prev) => !prev);
              }}
            >
              <MoreHorizontalIcon size={20} className="text-gray-500" />
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-10">
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => {
                    setShowMenu(false);
                    navigate(`/flow/${agent.id}`);
                  }}
                >
                  View the Flow
                </button>
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  onClick={() => { setShowMenu(false); alert('Delete functionality not implemented'); }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm text-gray-600 line-clamp-2">
          {agent.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${localStatus === 'Active' ? 'bg-green-100 text-green-800' : localStatus === 'Testing' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
            {localStatus}
          </span>
          <div className="text-sm text-gray-500">
            {agent.conversations.toLocaleString()} conversations
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Accuracy</span>
            <span>{agent.accuracy}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`h-2 rounded-full ${agent.accuracy >= 90 ? 'bg-green-500' : agent.accuracy >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{
            width: `${agent.accuracy}%`
          }}></div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 bg-gray-50 px-5 py-3 flex justify-between">
        <div className="text-xs text-gray-500">
          Last modified: {agent.lastModified}
        </div>
        <div className="flex space-x-2">
          <button
            className="p-1 rounded-full hover:bg-gray-200"
            title="View Reports"
            onClick={() => setShowReport(true)}
          >
            <BarChart2Icon size={18} className="text-gray-500" />
          </button>
          <button
            className="p-1 rounded-full hover:bg-gray-200"
            title="Edit Agent"
            onClick={onEdit ? () => onEdit(agent) : undefined}
          >
            <EditIcon size={18} className="text-gray-500" />
          </button>
        {/* Edit Modal */}
        {/* Edit modal removed; handled by parent */}
          {localStatus === 'Active' ? (
            <button
              className="p-1 rounded-full hover:bg-gray-200"
              title="Pause Agent"
              onClick={() => setLocalStatus('Inactive')}
            >
              <PauseIcon size={18} className="text-gray-500" />
            </button>
          ) : (
            <button
              className="p-1 rounded-full hover:bg-gray-200"
              title="Play Agent"
              onClick={() => setLocalStatus('Active')}
            >
              <PlayIcon size={18} className="text-gray-500" />
            </button>
          )}
        </div>
        {/* Report Modal */}
        {showReport && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-xs flex flex-col items-center">
              <button
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl font-bold focus:outline-none"
                onClick={() => setShowReport(false)}
                aria-label="Close"
              >
                &times;
              </button>
              <h3 className="text-xl font-bold mb-2 text-center w-full pt-2">{agent.name}</h3>
              <div className="flex flex-col items-center justify-center w-full py-2">
                <PieChart width={180} height={180} className="mx-auto">
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
                <div className="flex justify-center gap-4 mt-4 w-full">
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-3 h-3 rounded-full mr-1" style={{ background: COLORS[0] }}></span>
                    <span className="text-xs text-gray-700">Done</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-3 h-3 rounded-full mr-1" style={{ background: COLORS[1] }}></span>
                    <span className="text-xs text-gray-700">Remaining</span>
                  </div>
                </div>
                <div className="flex justify-center items-center gap-6 mt-4 w-full">
                  <span className="text-sm text-gray-700 font-medium">Total: <span className="font-bold">{totalConversations}</span></span>
                  <span className="text-sm text-indigo-600 font-semibold">Done: <span className="font-bold">{agent.conversations}</span></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}