'use client';

import { useState } from 'react';
import { Header } from './components/Header';
import { Stats } from './components/Stats';
import { SignalFeed } from './components/SignalFeed';
import { MyUnlocks } from './components/MyUnlocks';
import { Tabs } from './components/Tabs';
import { ChartBarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const [activeTab, setActiveTab] = useState('signals');

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Verified Trade Signals
          </h2>
          <p className="text-gray-400">
            Access proven trade signals from skilled traders for micro-payments
          </p>
        </div>

        <Stats />

        <Tabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={[
            {
              id: 'signals',
              label: 'Signal Feed',
              icon: <ChartBarIcon className="w-5 h-5" />,
            },
            {
              id: 'unlocks',
              label: 'My Unlocks',
              icon: <DocumentTextIcon className="w-5 h-5" />,
            },
          ]}
        />

        {activeTab === 'signals' && <SignalFeed />}
        {activeTab === 'unlocks' && <MyUnlocks />}
      </main>

      <footer className="border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Built on Monad Testnet
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="https://docs.monad.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-150">
                Docs
              </a>
              <a href="https://explorer.monad.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-150">
                Explorer
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
