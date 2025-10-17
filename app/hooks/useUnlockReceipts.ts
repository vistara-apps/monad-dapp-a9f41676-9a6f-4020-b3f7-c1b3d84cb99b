'use client';

import { useState, useEffect } from 'react';
import { UnlockReceipt } from '../types';
import { useAccount } from 'wagmi';

export function useUnlockReceipts() {
  const { address } = useAccount();
  const [receipts, setReceipts] = useState<UnlockReceipt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!address) {
      setReceipts([]);
      setLoading(false);
      return;
    }

    // Simulate fetching receipts from blockchain
    setTimeout(() => {
      setReceipts([]);
      setLoading(false);
    }, 500);
  }, [address]);

  const addReceipt = (receipt: UnlockReceipt) => {
    setReceipts(prev => [...prev, receipt]);
  };

  return { receipts, loading, addReceipt };
}
