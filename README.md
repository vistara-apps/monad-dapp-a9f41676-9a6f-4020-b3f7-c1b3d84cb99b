# TinyTrade - Verified Trade Signals Platform

A production-ready dApp for monetizing verified Hyperliquid trade signals with micro-transactions on Monad Testnet.

## Features

- **Signal Feed**: Browse verified trade signals from skilled traders
- **Micro-Payments**: Unlock signals for $0.01 using Monad's ultra-low gas fees
- **ERC-8004 Receipts**: Immutable proof of signal unlocks on-chain
- **Wallet Integration**: Connect with MetaMask, WalletConnect, or Coinbase Wallet
- **Real-time Stats**: Track platform metrics and signal performance

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem v2 for blockchain interactions
- Tailwind CSS for styling
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Monad Testnet Configuration

- Chain ID: 10143
- RPC: https://testnet.monad.xyz
- Explorer: https://explorer.monad.xyz
- Native Token: MON

## Usage

1. Connect your wallet to Monad Testnet
2. Browse available trade signals in the Signal Feed
3. Click "Unlock for $0.01" to access full signal details
4. View your unlocked signals in the "My Unlocks" tab

## Future Enhancements

- Hyperliquid API integration for real trade verification
- x402 protocol integration for optimized micro-payments
- ERC-8004 smart contract deployment for receipt minting
- Trader profile pages and reputation system
- Advanced filtering and sorting options
