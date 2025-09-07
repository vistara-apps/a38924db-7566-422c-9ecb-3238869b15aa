import { X402Config } from '@/types/x402';

// Base network configuration
export const BASE_MAINNET_CONFIG: X402Config = {
  chainId: 8453, // Base mainnet
  usdcContractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // USDC on Base
  rpcUrl: 'https://mainnet.base.org',
  blockConfirmations: 3,
};

export const BASE_SEPOLIA_CONFIG: X402Config = {
  chainId: 84532, // Base Sepolia testnet
  usdcContractAddress: '0x036CbD53842c5426634e7929541eC2318f3dCF7e', // USDC on Base Sepolia
  rpcUrl: 'https://sepolia.base.org',
  blockConfirmations: 1,
};

// Default to mainnet, but allow override via environment
export const getX402Config = (): X402Config => {
  const isTestnet = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_TESTNET === 'true';
  return isTestnet ? BASE_SEPOLIA_CONFIG : BASE_MAINNET_CONFIG;
};

// USDC token decimals (always 6 for USDC)
export const USDC_DECIMALS = 6;

// Gas limits for different operations
export const GAS_LIMITS = {
  USDC_TRANSFER: 65000,
  USDC_APPROVE: 50000,
} as const;

// Error codes for x402 operations
export const X402_ERROR_CODES = {
  WALLET_NOT_CONNECTED: 'WALLET_NOT_CONNECTED',
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  INSUFFICIENT_ALLOWANCE: 'INSUFFICIENT_ALLOWANCE',
  TRANSACTION_FAILED: 'TRANSACTION_FAILED',
  NETWORK_ERROR: 'NETWORK_ERROR',
  INVALID_AMOUNT: 'INVALID_AMOUNT',
  INVALID_RECIPIENT: 'INVALID_RECIPIENT',
  USER_REJECTED: 'USER_REJECTED',
} as const;
