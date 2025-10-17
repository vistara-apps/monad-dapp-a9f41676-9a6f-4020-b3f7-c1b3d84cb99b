'use client';

import { useUnlockReceipts } from '../hooks/useUnlockReceipts';
import { useAccount } from 'wagmi';
import { DocumentTextIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export function MyUnlocks() {
  const { receipts, loading } = useUnlockReceipts();
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="text-center py-20">
        <DocumentTextIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Connect your wallet to view unlocked signals</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <ArrowPathIcon className="w-8 h-8 text-purple-500 animate-spin" />
      </div>
    );
  }

  if (receipts.length === 0) {
    return (
      <div className="text-center py-20">
        <DocumentTextIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 mb-2">No unlocked signals yet</p>
        <p className="text-sm text-gray-500">Start unlocking signals to build your collection</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {receipts.map((receipt) => (
        <div
          key={receipt.tokenId}
          className="bg-gray-900 rounded-2xl p-6 border border-gray-800"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Receipt #{receipt.tokenId}</p>
              <p className="text-lg font-semibold text-white mt-1">
                Signal: {receipt.tradeSignalId}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Paid</p>
              <p className="text-lg font-semibold text-green-400">
                ${(receipt.paymentAmount / 100).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
