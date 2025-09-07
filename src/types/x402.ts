// x402 Payment Protocol Types

export interface X402PaymentRequest {
  amount: string;
  currency: 'USDC';
  recipient: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface X402PaymentResponse {
  transactionHash: string;
  status: 'pending' | 'confirmed' | 'failed';
  blockNumber?: number;
  gasUsed?: string;
  effectiveGasPrice?: string;
}

export interface X402Config {
  chainId: number;
  usdcContractAddress: string;
  rpcUrl: string;
  blockConfirmations: number;
  gasLimit: string;
  maxGasPrice: string;
}

export interface PaymentStatus {
  hash: string;
  status: 'pending' | 'confirmed' | 'failed';
  confirmations: number;
  requiredConfirmations: number;
  blockNumber?: number;
}

export interface WalletConnection {
  address: string;
  chainId: number;
  isConnected: boolean;
}

export interface X402Error {
  code: string;
  message: string;
  details?: any;
}
