import { useState, useCallback, useEffect } from 'react';
import { useWalletClient, usePublicClient, useAccount, useBalance } from 'wagmi';
import { parseUnits, formatUnits, isAddress } from 'viem';
import { 
  X402PaymentRequest, 
  X402PaymentResponse, 
  PaymentStatus, 
  X402Error,
  WalletConnection 
} from '@/types/x402';
import { 
  getX402Config, 
  USDC_DECIMALS, 
  GAS_LIMITS, 
  X402_ERROR_CODES 
} from '@/lib/x402-config';
import { X402Client } from '@/lib/x402-client';

// USDC ABI for transfer function
const USDC_ABI = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'allowance',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'approve',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
] as const;

export interface UseX402PaymentReturn {
  // State
  isLoading: boolean;
  error: X402Error | null;
  paymentStatus: PaymentStatus | null;
  walletConnection: WalletConnection | null;
  usdcBalance: string | null;
  
  // Actions
  makePayment: (request: X402PaymentRequest) => Promise<X402PaymentResponse>;
  checkPaymentStatus: (hash: string) => Promise<PaymentStatus>;
  clearError: () => void;
  refreshBalance: () => void;
  
  // Utilities
  validatePaymentRequest: (request: X402PaymentRequest) => Promise<boolean>;
  estimateGasCost: (request: X402PaymentRequest) => Promise<string>;
}

export function useX402Payment(): UseX402PaymentReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<X402Error | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus | null>(null);
  const [x402Client] = useState(() => new X402Client());
  
  const { data: walletClient } = useWalletClient();
  const publicClient = usePublicClient();
  const { address, isConnected, chainId } = useAccount();
  
  const config = getX402Config();
  
  // Get USDC balance
  const { data: usdcBalance, refetch: refetchBalance } = useBalance({
    address,
    token: config.usdcContractAddress as `0x${string}`,
    enabled: !!address && isConnected,
  });

  // Wallet connection state
  const walletConnection: WalletConnection | null = address && isConnected ? {
    address,
    chainId: chainId || 0,
    isConnected,
  } : null;

  // Create error helper
  const createError = useCallback((code: string, message: string, details?: any): X402Error => ({
    code,
    message,
    details,
  }), []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Refresh balance
  const refreshBalance = useCallback(() => {
    refetchBalance();
  }, [refetchBalance]);

  // Validate payment request
  const validatePaymentRequest = useCallback(async (request: X402PaymentRequest): Promise<boolean> => {
    try {
      if (!walletConnection) {
        throw createError(X402_ERROR_CODES.WALLET_NOT_CONNECTED, 'Wallet not connected');
      }

      if (!request.amount || parseFloat(request.amount) <= 0) {
        throw createError(X402_ERROR_CODES.INVALID_AMOUNT, 'Amount must be greater than 0');
      }

      if (!isAddress(request.recipient)) {
        throw createError(X402_ERROR_CODES.INVALID_RECIPIENT, 'Invalid recipient address');
      }

      // Check if user has sufficient USDC balance
      const amountWei = parseUnits(request.amount, USDC_DECIMALS);
      const balanceWei = usdcBalance?.value || 0n;
      
      if (balanceWei < amountWei) {
        throw createError(
          X402_ERROR_CODES.INSUFFICIENT_BALANCE, 
          `Insufficient USDC balance. Required: ${request.amount}, Available: ${formatUnits(balanceWei, USDC_DECIMALS)}`
        );
      }

      return true;
    } catch (err) {
      const error = err as X402Error;
      setError(error);
      return false;
    }
  }, [walletConnection, usdcBalance, createError]);

  // Estimate gas cost
  const estimateGasCost = useCallback(async (request: X402PaymentRequest): Promise<string> => {
    try {
      if (!publicClient || !walletConnection) {
        throw createError(X402_ERROR_CODES.WALLET_NOT_CONNECTED, 'Wallet not connected');
      }

      const amountWei = parseUnits(request.amount, USDC_DECIMALS);
      
      // Estimate gas for USDC transfer
      const gasEstimate = await publicClient.estimateContractGas({
        address: config.usdcContractAddress as `0x${string}`,
        abi: USDC_ABI,
        functionName: 'transfer',
        args: [request.recipient as `0x${string}`, amountWei],
        account: walletConnection.address as `0x${string}`,
      });

      // Get current gas price
      const gasPrice = await publicClient.getGasPrice();
      
      // Calculate total cost in ETH
      const gasCost = gasEstimate * gasPrice;
      
      return formatUnits(gasCost, 18); // ETH has 18 decimals
    } catch (err) {
      throw createError(X402_ERROR_CODES.NETWORK_ERROR, 'Failed to estimate gas cost', err);
    }
  }, [publicClient, walletConnection, config.usdcContractAddress, createError]);

  // Make payment
  const makePayment = useCallback(async (request: X402PaymentRequest): Promise<X402PaymentResponse> => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (!walletClient || !publicClient || !walletConnection) {
        throw createError(X402_ERROR_CODES.WALLET_NOT_CONNECTED, 'Wallet not connected');
      }

      // Validate request
      const isValid = await validatePaymentRequest(request);
      if (!isValid) {
        throw error; // Error already set by validatePaymentRequest
      }

      const amountWei = parseUnits(request.amount, USDC_DECIMALS);

      // Execute USDC transfer
      const hash = await walletClient.writeContract({
        address: config.usdcContractAddress as `0x${string}`,
        abi: USDC_ABI,
        functionName: 'transfer',
        args: [request.recipient as `0x${string}`, amountWei],
        gas: BigInt(GAS_LIMITS.USDC_TRANSFER),
      });

      // Wait for transaction confirmation
      const receipt = await publicClient.waitForTransactionReceipt({ 
        hash,
        confirmations: config.blockConfirmations,
      });

      const response: X402PaymentResponse = {
        transactionHash: hash,
        status: receipt.status === 'success' ? 'confirmed' : 'failed',
        blockNumber: Number(receipt.blockNumber),
        gasUsed: receipt.gasUsed.toString(),
        effectiveGasPrice: receipt.effectiveGasPrice.toString(),
      };

      // Update payment status
      setPaymentStatus({
        hash,
        status: response.status,
        confirmations: config.blockConfirmations,
        requiredConfirmations: config.blockConfirmations,
        timestamp: Date.now(),
      });

      // Refresh balance after successful payment
      refreshBalance();

      return response;
    } catch (err: any) {
      let error: X402Error;
      
      if (err.code === 'ACTION_REJECTED') {
        error = createError(X402_ERROR_CODES.USER_REJECTED, 'Transaction rejected by user');
      } else if (err.code) {
        error = err; // Already an X402Error
      } else {
        error = createError(X402_ERROR_CODES.TRANSACTION_FAILED, 'Payment failed', err);
      }
      
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [
    walletClient, 
    publicClient, 
    walletConnection, 
    config, 
    validatePaymentRequest, 
    createError, 
    refreshBalance,
    error
  ]);

  // Check payment status
  const checkPaymentStatus = useCallback(async (hash: string): Promise<PaymentStatus> => {
    try {
      if (!publicClient) {
        throw createError(X402_ERROR_CODES.NETWORK_ERROR, 'Public client not available');
      }

      const receipt = await publicClient.getTransactionReceipt({ hash: hash as `0x${string}` });
      const currentBlock = await publicClient.getBlockNumber();
      const confirmations = Number(currentBlock - receipt.blockNumber);

      const status: PaymentStatus = {
        hash,
        status: receipt.status === 'success' ? 
          (confirmations >= config.blockConfirmations ? 'confirmed' : 'pending') : 
          'failed',
        confirmations,
        requiredConfirmations: config.blockConfirmations,
        timestamp: Date.now(),
      };

      setPaymentStatus(status);
      return status;
    } catch (err) {
      throw createError(X402_ERROR_CODES.NETWORK_ERROR, 'Failed to check payment status', err);
    }
  }, [publicClient, config.blockConfirmations, createError]);

  return {
    // State
    isLoading,
    error,
    paymentStatus,
    walletConnection,
    usdcBalance: usdcBalance ? formatUnits(usdcBalance.value, USDC_DECIMALS) : null,
    
    // Actions
    makePayment,
    checkPaymentStatus,
    clearError,
    refreshBalance,
    
    // Utilities
    validatePaymentRequest,
    estimateGasCost,
  };
}
