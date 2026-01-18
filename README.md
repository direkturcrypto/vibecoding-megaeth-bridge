# MegaETH Bridge

A web application for bridging ETH from Ethereum Mainnet to MegaETH network.

## Features

- Bridge ETH from Ethereum Mainnet to MegaETH
- Wallet connection via RainbowKit (supports MetaMask, WalletConnect, Coinbase Wallet, etc.)
- Real-time balance display for both networks
- Transaction status tracking
- Responsive design with modern UI

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Web3**:
  - wagmi v2
  - viem
  - RainbowKit
- **State Management**: TanStack Query

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/direkturcrypto/vibecoding-megaeth-bridge.git
cd vibecoding-megaeth-bridge
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
```

## Deployment

This project is optimized for deployment on Vercel. Simply connect your GitHub repository to Vercel for automatic deployments.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/direkturcrypto/vibecoding-megaeth-bridge)

## Networks

| Network | Chain ID | RPC URL |
|---------|----------|---------|
| Ethereum Mainnet | 1 | Default |
| MegaETH | 4326 | https://mainnet.megaeth.com/rpc |

## Contract

Bridge Contract Address: `0x7f82f57F0Dd546519324392e408b01fcC7D709e8`

## License

MIT

## Author

Built with vibes by [direkturcrypto](https://github.com/direkturcrypto)
