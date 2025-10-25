import React from 'react';
import { BarChart3Icon, TrendingUpIcon, UsersIcon, ZapIcon, ArrowRightIcon, BotIcon, NetworkIcon, PuzzleIcon } from 'lucide-react';
import { MetricsCard } from '../components/dashboard/MetricsCard';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { RecentAgentsTable } from '../components/dashboard/RecentAgentsTable';
export function Dashboard() {
  return <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex space-x-2">
          <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Export
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard title="Total Agents" value="24" change="+12%" icon={<BotIcon className="text-indigo-600" />} />
        <MetricsCard title="Active Conversations" value="1,284" change="+8.2%" icon={<UsersIcon className="text-green-600" />} />
        <MetricsCard title="Avg. Response Time" value="1.2s" change="-0.3s" isPositive={true} icon={<ZapIcon className="text-amber-600" />} />
        <MetricsCard title="Resolution Rate" value="92.4%" change="+3.1%" icon={<TrendingUpIcon className="text-blue-600" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-gray-900">
              Conversation Metrics
            </h2>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50">
                Hourly
              </button>
              <button className="px-3 py-1 text-xs bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md">
                Daily
              </button>
              <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50">
                Weekly
              </button>
            </div>
          </div>
          <ActivityChart />
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
          </div>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                  <BotIcon size={18} className="text-indigo-600" />
                </div>
                <span className="font-medium">Create New Agent</span>
              </div>
              <ArrowRightIcon size={16} />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <NetworkIcon size={18} className="text-gray-600" />
                </div>
                <span className="font-medium">Build New Flow</span>
              </div>
              <ArrowRightIcon size={16} />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <PuzzleIcon size={18} className="text-gray-600" />
                </div>
                <span className="font-medium">Add Integration</span>
              </div>
              <ArrowRightIcon size={16} />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <BarChart3Icon size={18} className="text-gray-600" />
                </div>
                <span className="font-medium">View Reports</span>
              </div>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Agents</h2>
        </div>
        <RecentAgentsTable />
      </div>
    </div>;
}