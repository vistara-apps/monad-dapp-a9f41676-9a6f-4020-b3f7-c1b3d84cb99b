'use client';

import { useTradeSignals } from '../hooks/useTradeSignals';
import { TradeSignalCard } from './TradeSignalCard';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

export function SignalFeed() {
  const { signals, loading, unlockSignal } = useTradeSignals();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <ArrowPathIcon className="w-8 h-8 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {signals.map((signal) => (
        <TradeSignalCard
          key={signal.signalId}
          signal={signal}
          onUnlock={unlockSignal}
        />
      ))}
    </div>
  );
}
