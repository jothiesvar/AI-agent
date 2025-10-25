import React from 'react';
import { MoreHorizontalIcon, PlayIcon, PauseIcon, EditIcon, BarChart2Icon } from 'lucide-react';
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
}
interface AgentListProps {
  agents: Agent[];
}
export function AgentList({
  agents
}: AgentListProps) {
  return <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Agent
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Type
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Conversations
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Accuracy
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Last Modified
          </th>
          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {agents.map(agent => <tr key={agent.id} className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-indigo-100 rounded-md flex items-center justify-center text-indigo-600 mr-3">
                  {agent.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {agent.name}
                  </div>
                  <div className="text-sm text-gray-500 truncate max-w-xs">
                    {agent.description}
                  </div>
                </div>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm text-gray-900">{agent.type}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${agent.status === 'Active' ? 'bg-green-100 text-green-800' : agent.status === 'Testing' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                {agent.status}
              </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {agent.conversations.toLocaleString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                  <div className={`h-2 rounded-full ${agent.accuracy >= 90 ? 'bg-green-500' : agent.accuracy >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{
                width: `${agent.accuracy}%`
              }}></div>
                </div>
                <span className="text-sm text-gray-500">{agent.accuracy}%</span>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {agent.lastModified}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <div className="flex justify-end space-x-2">
                <button className="p-1 rounded-full hover:bg-gray-200">
                  <BarChart2Icon size={18} className="text-gray-500" />
                </button>
                <button className="p-1 rounded-full hover:bg-gray-200">
                  <EditIcon size={18} className="text-gray-500" />
                </button>
                {agent.status === 'Active' ? <button className="p-1 rounded-full hover:bg-gray-200">
                    <PauseIcon size={18} className="text-gray-500" />
                  </button> : <button className="p-1 rounded-full hover:bg-gray-200">
                    <PlayIcon size={18} className="text-gray-500" />
                  </button>}
                <button className="p-1 rounded-full hover:bg-gray-200">
                  <MoreHorizontalIcon size={18} className="text-gray-500" />
                </button>
              </div>
            </td>
          </tr>)}
      </tbody>
    </table>;
}