import { X402Config } from '@/types/x402';

// Base mainnet configuration
const BASE_MAINNET_CONFIG: X402Config = {
  chainId: 8453,
  usdcContractAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  rpcUrl: 'https://mainnet.base.org',
  blockConfirmations: 3,
  gasLimit: '100000',
  maxGasPrice: '20000000000', // 20 gwei
};

// Base Sepolia testnet configuration
const BASE_SEPOLIA_CONFIG: X402Config = {
  chainId: 84532,
  usdcContractAddress: '0x036CbD53842c5426634e7929541eC2318f3dCF7e',
  rpcUrl: 'https://sepolia.base.org',
  blockConfirmations: 1,
  gasLimit: '100000',
  maxGasPrice: '20000000000', // 20 gwei
};

// Error codes for x402 protocol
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

// Get configuration based on environment
export function getX402Config(): X402Config {
  const isTestnet = process.env.NEXT_PUBLIC_TESTNET === 'true';
  return isTestnet ? BASE_SEPOLIA_CONFIG : BASE_MAINNET_CONFIG;
}

// Validate Ethereum address format
export function isValidEthereumAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

// Convert USDC amount to wei (6 decimals)
export function usdcToWei(amount: string): bigint {
  const USDC_DECIMALS = 6;
  const amountFloat = parseFloat(amount);
  if (isNaN(amountFloat) || amountFloat <= 0) {
    throw new Error('Invalid amount');
  }
  return BigInt(Math.floor(amountFloat * Math.pow(10, USDC_DECIMALS)));
}

// Convert wei to USDC amount (6 decimals)
export function weiToUsdc(wei: bigint): string {
  const USDC_DECIMALS = 6;
  const divisor = BigInt(Math.pow(10, USDC_DECIMALS));
  const quotient = wei / divisor;
  const remainder = wei % divisor;
  
  if (remainder === 0n) {
    return quotient.toString();
  }
  
  const remainderStr = remainder.toString().padStart(USDC_DECIMALS, '0');
  const trimmedRemainder = remainderStr.replace(/0+$/, '');
  
  if (trimmedRemainder === '') {
    return quotient.toString();
  }
  
  return `${quotient}.${trimmedRemainder}`;
}
