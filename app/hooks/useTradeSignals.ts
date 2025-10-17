'use client';

import { useState, useEffect } from 'react';
import { TradeSignal } from '../types';

// Mock data for demonstration
const mockSignals: TradeSignal[] = [
  {
    signalId: '0x1a2b3c',
    traderAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    hyperliquidTradeId: 'HL-12345',
    asset: 'ETH/USD',
    direction: 'LONG',
    entryTimestamp: Date.now() - 3600000,
    partialPnlHidden: '+12% to +18%',
    fullPnl: 15.3,
    isVisible: true,
    unlockFee: 1,
    isUnlocked: false,
    traderName: 'CryptoWhale',
  },
  {
    signalId: '0x4d5e6f',
    traderAddress: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    hyperliquidTradeId: 'HL-12346',
    asset: 'BTC/USD',
    direction: 'SHORT',
    entryTimestamp: Date.now() - 7200000,
    partialPnlHidden: '+8% to +12%',
    fullPnl: 10.7,
    isVisible: true,
    unlockFee: 1,
    isUnlocked: false,
    traderName: 'AlphaTrader',
  },
  {
    signalId: '0x7g8h9i',
    traderAddress: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    hyperliquidTradeId: 'HL-12347',
    asset: 'SOL/USD',
    direction: 'LONG',
    entryTimestamp: Date.now() - 1800000,
    partialPnlHidden: '+20% to +28%',
    fullPnl: 24.5,
    isVisible: true,
    unlockFee: 1,
    isUnlocked: false,
    traderName: 'SolanaKing',
  },
];

export function useTradeSignals() {
  const [signals, setSignals] = useState<TradeSignal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setSignals(mockSignals);
      setLoading(false);
    }, 500);
  }, []);

  const unlockSignal = (signalId: string) => {
    setSignals(prev =>
      prev.map(signal =>
        signal.signalId === signalId
          ? { ...signal, isUnlocked: true }
          : signal
      )
    );
  };

  return { signals, loading, unlockSignal };
}
