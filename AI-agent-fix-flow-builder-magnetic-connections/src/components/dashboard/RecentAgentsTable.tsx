import { MoreHorizontalIcon, ExternalLinkIcon } from 'lucide-react';
export function RecentAgentsTable() {
  const agents = [{
    id: 1,
    name: 'Customer Support Agent',
    type: 'Support',
    status: 'Active',
    conversations: 1243,
    created: '2 days ago'
  }, {
    id: 2,
    name: 'Sales Assistant',
    type: 'Sales',
    status: 'Active',
    conversations: 872,
    created: '5 days ago'
  }, {
    id: 3,
    name: 'Onboarding Guide',
    type: 'Onboarding',
    status: 'Active',
    conversations: 456,
    created: '1 week ago'
  }, {
    id: 4,
    name: 'Technical Support',
    type: 'Support',
    status: 'Inactive',
    conversations: 0,
    created: '3 days ago'
  }, {
    id: 5,
    name: 'Lead Qualifier',
    type: 'Marketing',
    status: 'Testing',
    conversations: 25,
    created: '1 day ago'
  }];

  const handleExternalLinkClick = (agentId: number) => {
    console.log(`Navigate to agent ${agentId}`);
    // Add navigation logic here
  };

  const handleMoreOptionsClick = (agentId: number) => {
    console.log(`Show options for agent ${agentId}`);
    // Add menu logic here
  };

  return <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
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
              Created
            </th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {agents.map(agent => <tr key={agent.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-left text-sm text-gray-900 flex items-center">
                <div className="w-8 h-8 bg-indigo-100 rounded-md flex items-center justify-center text-indigo-600 mr-3">
                  {agent.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {agent.name}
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
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex justify-center items-center">
                {agent.conversations.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {agent.created}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex justify-center items-center space-x-2">
                <button
                  className="text-indigo-600 hover:text-indigo-900"
                  onClick={() => handleExternalLinkClick(agent.id)}
                >
                  <ExternalLinkIcon size={18} />
                </button>
                <button
                  className="text-gray-400 hover:text-gray-500"
                  onClick={() => handleMoreOptionsClick(agent.id)}
                >
                  <MoreHorizontalIcon size={18} />
                </button>
              </td>
            </tr>)}
        </tbody>
      </table>
    </div>;
}