import { createConfig, http } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { metaMask, coinbaseWallet, walletConnect } from 'wagmi/connectors';

// Get WalletConnect project ID from environment
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id';

// Determine which chains to support based on environment
const isTestnet = process.env.NEXT_PUBLIC_TESTNET === 'true';
const chains = isTestnet ? [baseSepolia] : [base, baseSepolia];

// Configure wagmi
export const wagmiConfig = createConfig({
  chains,
  connectors: [
    metaMask(),
    coinbaseWallet({
      appName: 'CampusConnect Hub',
      appLogoUrl: 'https://example.com/logo.png',
    }),
    walletConnect({
      projectId,
      metadata: {
        name: 'CampusConnect Hub',
        description: 'CampusConnect Hub with x402 payment integration',
        url: 'https://campusconnect.example.com',
        icons: ['https://example.com/logo.png'],
      },
    }),
  ],
  transports: {
    [base.id]: http('https://mainnet.base.org'),
    [baseSepolia.id]: http('https://sepolia.base.org'),
  },
});
