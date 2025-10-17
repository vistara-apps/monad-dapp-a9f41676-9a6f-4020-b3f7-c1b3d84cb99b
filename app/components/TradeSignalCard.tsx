'use client';

import { TradeSignal } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { 
  LockClosedIcon, 
  LockOpenIcon, 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  ClockIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useSendTransaction, useSwitchChain, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';

interface TradeSignalCardProps {
  signal: TradeSignal;
  onUnlock: (signalId: string) => void;
}

export function TradeSignalCard({ signal, onUnlock }: TradeSignalCardProps) {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const { chain } = useAccount();

  const handleUnlock = async () => {
    setIsUnlocking(true);
    
    try {
      // Switch to Monad Testnet if needed
      if (chain?.id !== monadTestnet.id) {
        await switchChain({ chainId: monadTestnet.id });
      }

      // Send micro-payment (0.001 MON for demo)
      await sendTransaction({
        to: signal.traderAddress as `0x${string}`,
        value: parseEther('0.001'),
      });

      // Simulate receipt minting and unlock
      setTimeout(() => {
        onUnlock(signal.signalId);
        setIsUnlocking(false);
      }, 1500);
    } catch (error) {
      console.error('Unlock failed:', error);
      setIsUnlocking(false);
    }
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-purple-500 transition-all duration-250 shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${
            signal.direction === 'LONG' ? 'bg-green-500 bg-opacity-20' : 'bg-red-500 bg-opacity-20'
          }`}>
            {signal.direction === 'LONG' ? (
              <ArrowTrendingUpIcon className="w-6 h-6 text-green-400" />
            ) : (
              <ArrowTrendingDownIcon className="w-6 h-6 text-red-400" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{signal.asset}</h3>
            <p className="text-sm text-gray-400">{signal.traderName}</p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          signal.direction === 'LONG' 
            ? 'bg-green-500 bg-opacity-20 text-green-400' 
            : 'bg-red-500 bg-opacity-20 text-red-400'
        }`}>
          {signal.direction}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <ClockIcon className="w-4 h-4" />
          {formatDistanceToNow(signal.entryTimestamp, { addSuffix: true })}
        </div>

        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">P&L</span>
            {signal.isUnlocked ? (
              <LockOpenIcon className="w-5 h-5 text-green-400" />
            ) : (
              <LockClosedIcon className="w-5 h-5 text-yellow-400" />
            )}
          </div>
          
          {signal.isUnlocked ? (
            <div className="text-2xl font-bold text-green-400">
              +{signal.fullPnl}%
            </div>
          ) : (
            <div className="text-lg font-medium text-gray-300">
              {signal.partialPnlHidden}
            </div>
          )}
        </div>
      </div>

      {!signal.isUnlocked && (
        <button
          onClick={handleUnlock}
          disabled={isUnlocking}
          className="w-full bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <CurrencyDollarIcon className="w-5 h-5" />
          {isUnlocking ? 'Unlocking...' : `Unlock for $0.01`}
        </button>
      )}

      {signal.isUnlocked && (
        <div className="bg-green-500 bg-opacity-20 border border-green-500 rounded-lg p-3 text-center">
          <p className="text-sm text-green-400 font-medium">Signal Unlocked</p>
        </div>
      )}
    </div>
  );
}
