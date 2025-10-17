'use client';

import { ChartBarIcon, CurrencyDollarIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export function Stats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-purple-500 bg-opacity-20 rounded-lg">
            <ChartBarIcon className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-sm font-medium text-gray-400">Total Signals</h3>
        </div>
        <p className="text-3xl font-bold text-white">1,247</p>
        <p className="text-sm text-green-400 mt-1">+12% this week</p>
      </div>

      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-green-500 bg-opacity-20 rounded-lg">
            <CurrencyDollarIcon className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="text-sm font-medium text-gray-400">Avg P&L</h3>
        </div>
        <p className="text-3xl font-bold text-white">+18.3%</p>
        <p className="text-sm text-gray-400 mt-1">Across all signals</p>
      </div>

      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-500 bg-opacity-20 rounded-lg">
            <UserGroupIcon className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-sm font-medium text-gray-400">Active Traders</h3>
        </div>
        <p className="text-3xl font-bold text-white">342</p>
        <p className="text-sm text-blue-400 mt-1">+8 new today</p>
      </div>
    </div>
  );
}
