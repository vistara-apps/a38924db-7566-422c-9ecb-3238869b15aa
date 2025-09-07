# CampusConnect Hub - x402 Payment Flow

A comprehensive implementation of the x402 payment protocol using wagmi, USDC on Base, and React/Next.js.

## 🚀 Features

- **x402 Protocol Integration**: Full implementation of x402 payment flow with axios interceptors
- **Wagmi useWalletClient**: Seamless wallet connectivity with MetaMask, Coinbase Wallet, and WalletConnect
- **USDC on Base**: Native USDC support on Base network for fast, low-cost transactions
- **Transaction Confirmations**: Real-time confirmation tracking with configurable requirements
- **Comprehensive Error Handling**: Robust error handling for all payment scenarios
- **TypeScript**: Full type safety throughout the application
- **Responsive UI**: Modern, mobile-friendly interface built with Tailwind CSS

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Blockchain**: wagmi v2, viem v2, Base network
- **Payments**: x402-axios, USDC token contract
- **Styling**: Tailwind CSS with custom design system
- **Testing**: Jest with comprehensive test coverage

## 📋 Implementation Checklist

- [x] **Use wagmi useWalletClient + x402-axios**: Integrated wagmi hooks with custom x402 client
- [x] **Test payment flow end-to-end**: Complete payment form with validation and confirmation
- [x] **Verify USDC on Base integration**: Configured for both mainnet and testnet
- [x] **Check transaction confirmations**: Real-time confirmation tracking with block monitoring
- [x] **Test error handling**: Comprehensive error handling for all scenarios

## 🏗 Architecture

### Core Components

1. **X402Client** (`src/lib/x402-client.ts`)
   - Axios-based client with x402 protocol interceptors
   - Payment request validation and processing
   - Error handling and response formatting

2. **useX402Payment Hook** (`src/hooks/useX402Payment.ts`)
   - React hook integrating wagmi with x402 protocol
   - Wallet state management and USDC balance tracking
   - Payment execution and status monitoring

3. **Payment Components**
   - `X402PaymentForm`: Complete payment interface
   - `WalletConnect`: Multi-wallet connection component

### Configuration

- **Base Networks**: Supports both mainnet (8453) and Sepolia testnet (84532)
- **USDC Contracts**: Configured with official USDC contract addresses
- **Gas Optimization**: Predefined gas limits for efficient transactions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A Web3 wallet (MetaMask, Coinbase Wallet, etc.)
- USDC tokens on Base network

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

```env
# Optional: WalletConnect Project ID
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Optional: Enable testnet mode
NEXT_PUBLIC_TESTNET=false
```

### Development

```bash
# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 💳 Payment Flow

### 1. Wallet Connection
- Users connect via MetaMask, Coinbase Wallet, or WalletConnect
- Automatic network detection and switching to Base
- Real-time USDC balance display

### 2. Payment Request
- Form validation for recipient address and amount
- Gas estimation for transaction cost preview
- Metadata support for payment descriptions

### 3. Transaction Execution
- USDC transfer via smart contract interaction
- Real-time transaction status updates
- Confirmation tracking with block monitoring

### 4. Confirmation & Receipt
- Transaction hash and block explorer links
- Payment history tracking
- Success/failure notifications

## 🔧 Configuration Options

### Network Configuration

```typescript
// Base mainnet
const BASE_MAINNET_CONFIG = {
  chainId: 8453,
  usdcContractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  rpcUrl: 'https://mainnet.base.org',
  blockConfirmations: 3,
};

// Base Sepolia testnet
const BASE_SEPOLIA_CONFIG = {
  chainId: 84532,
  usdcContractAddress: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
  rpcUrl: 'https://sepolia.base.org',
  blockConfirmations: 1,
};
```

### x402 Client Configuration

```typescript
const x402Client = new X402Client({
  chainId: 8453,
  usdcContractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  rpcUrl: 'https://mainnet.base.org',
  blockConfirmations: 3,
});
```

## 🧪 Testing

The implementation includes comprehensive tests covering:

- x402 client functionality
- Payment request validation
- Error handling scenarios
- USDC decimal conversion
- Configuration validation

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🔐 Security Features

- **Input Validation**: All payment inputs are validated client-side and server-side
- **Address Verification**: Ethereum address format validation
- **Balance Checks**: Insufficient balance detection before transaction
- **Gas Estimation**: Accurate gas cost calculation
- **Error Boundaries**: Graceful error handling and user feedback

## 📱 Mobile Support

- Responsive design optimized for mobile devices
- Mobile wallet integration (MetaMask Mobile, Coinbase Wallet)
- Touch-friendly interface elements
- Progressive Web App capabilities

## 🌐 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For questions or issues:
- Create an issue in this repository
- Check the documentation
- Review the test files for usage examples

---

**Built with ❤️ for CampusConnect Hub using x402 protocol, wagmi, and USDC on Base.**
