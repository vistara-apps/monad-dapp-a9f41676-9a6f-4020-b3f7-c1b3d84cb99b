export interface TraderProfile {
  walletAddress: string;
  displayName: string;
  bio: string;
  totalSignalsProvided: number;
  averagePnl: number;
  totalEarnings: number;
}

export interface TradeSignal {
  signalId: string;
  traderAddress: string;
  hyperliquidTradeId: string;
  asset: string;
  direction: 'LONG' | 'SHORT';
  entryTimestamp: number;
  partialPnlHidden: string;
  fullPnl: number;
  isVisible: boolean;
  unlockFee: number;
  isUnlocked: boolean;
  traderName?: string;
}

export interface UnlockReceipt {
  tokenId: string;
  consumerAddress: string;
  traderAddress: string;
  tradeSignalId: string;
  unlockTimestamp: number;
  paymentAmount: number;
}
