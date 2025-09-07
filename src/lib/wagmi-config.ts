import { createConfig, http } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors';

// Project ID for WalletConnect (you should replace this with your own)
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id';

export const wagmiConfig = createConfig({
  chains: [base, baseSepolia],
  connectors: [
    metaMask(),
    coinbaseWallet({
      appName: 'CampusConnect Hub',
      appLogoUrl: '/logo.png',
    }),
    walletConnect({
      projectId,
      metadata: {
        name: 'CampusConnect Hub',
        description: 'CampusConnect Hub with x402 payment integration',
        url: 'https://campusconnect.hub',
        icons: ['/logo.png'],
      },
    }),
  ],
  transports: {
    [base.id]: http('https://mainnet.base.org'),
    [baseSepolia.id]: http('https://sepolia.base.org'),
  },
});

// Re-export chains for convenience
export { base, baseSepolia };
