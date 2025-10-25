import React from 'react';
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
interface MetricsCardProps {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
  isPositive?: boolean;
}
export function MetricsCard({
  title,
  value,
  change,
  icon,
  isPositive = true
}: MetricsCardProps) {
  return <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div className="p-2 rounded-lg bg-gray-50">{icon}</div>
      </div>
      <div className="flex items-end">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <div className={`ml-2 flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUpIcon size={16} className="mr-1" /> : <TrendingDownIcon size={16} className="mr-1" />}
          <span>{change}</span>
        </div>
      </div>
    </div>;
}