import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { parseUnits, formatUnits, isAddress } from 'viem';
import { 
  X402PaymentRequest, 
  X402PaymentResponse, 
  X402Error, 
  PaymentStatus,
  X402Config 
} from '@/types/x402';
import { 
  getX402Config, 
  USDC_DECIMALS, 
  X402_ERROR_CODES 
} from './x402-config';

export class X402Client {
  private axiosInstance: AxiosInstance;
  private config: X402Config;

  constructor(config?: Partial<X402Config>) {
    this.config = { ...getX402Config(), ...config };
    
    // Create axios instance with x402 interceptors
    this.axiosInstance = axios.create({
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Protocol': 'x402',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor for x402 protocol
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Add x402 specific headers
        config.headers['X-Chain-Id'] = this.config.chainId.toString();
        config.headers['X-Token-Contract'] = this.config.usdcContractAddress;
        
        return config;
      },
      (error) => {
        return Promise.reject(this.createX402Error('NETWORK_ERROR', 'Request setup failed', error));
      }
    );

    // Response interceptor for error handling
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.code === 'ECONNABORTED') {
          return Promise.reject(this.createX402Error('NETWORK_ERROR', 'Request timeout'));
        }
        
        if (error.response?.status === 402) {
          // Handle x402 payment required responses
          return Promise.reject(this.createX402Error('PAYMENT_REQUIRED', 'Payment required', error.response.data));
        }

        return Promise.reject(this.createX402Error('NETWORK_ERROR', 'Network request failed', error));
      }
    );
  }

  /**
   * Validate payment request parameters
   */
  private validatePaymentRequest(request: X402PaymentRequest): void {
    if (!request.amount || parseFloat(request.amount) <= 0) {
      throw this.createX402Error('INVALID_AMOUNT', 'Amount must be greater than 0');
    }

    if (!isAddress(request.recipient)) {
      throw this.createX402Error('INVALID_RECIPIENT', 'Invalid recipient address');
    }

    if (request.currency !== 'USDC') {
      throw this.createX402Error('INVALID_CURRENCY', 'Only USDC is supported');
    }
  }

  /**
   * Convert amount to wei (considering USDC has 6 decimals)
   */
  private amountToWei(amount: string): bigint {
    try {
      return parseUnits(amount, USDC_DECIMALS);
    } catch (error) {
      throw this.createX402Error('INVALID_AMOUNT', 'Invalid amount format');
    }
  }

  /**
   * Convert wei to readable amount
   */
  private weiToAmount(wei: bigint): string {
    return formatUnits(wei, USDC_DECIMALS);
  }

  /**
   * Create standardized x402 error
   */
  private createX402Error(code: string, message: string, details?: any): X402Error {
    return {
      code,
      message,
      details,
    };
  }

  /**
   * Make a payment request with x402 protocol
   */
  async makePaymentRequest(
    url: string, 
    paymentRequest: X402PaymentRequest,
    options?: AxiosRequestConfig
  ): Promise<X402PaymentResponse> {
    try {
      this.validatePaymentRequest(paymentRequest);

      const response = await this.axiosInstance.post(url, {
        payment: {
          amount: this.amountToWei(paymentRequest.amount).toString(),
          currency: paymentRequest.currency,
          recipient: paymentRequest.recipient,
          description: paymentRequest.description,
          metadata: paymentRequest.metadata,
        },
      }, options);

      return response.data;
    } catch (error) {
      if (error instanceof Error && 'code' in error) {
        throw error; // Re-throw x402 errors
      }
      throw this.createX402Error('TRANSACTION_FAILED', 'Payment request failed', error);
    }
  }

  /**
   * Check payment status
   */
  async checkPaymentStatus(transactionHash: string): Promise<PaymentStatus> {
    try {
      const response = await this.axiosInstance.get(`/api/payments/${transactionHash}/status`);
      return response.data;
    } catch (error) {
      throw this.createX402Error('NETWORK_ERROR', 'Failed to check payment status', error);
    }
  }

  /**
   * Get payment history
   */
  async getPaymentHistory(address: string, limit = 10): Promise<PaymentStatus[]> {
    try {
      const response = await this.axiosInstance.get(`/api/payments/history`, {
        params: { address, limit },
      });
      return response.data;
    } catch (error) {
      throw this.createX402Error('NETWORK_ERROR', 'Failed to fetch payment history', error);
    }
  }

  /**
   * Estimate gas for payment
   */
  async estimatePaymentGas(paymentRequest: X402PaymentRequest): Promise<bigint> {
    try {
      this.validatePaymentRequest(paymentRequest);
      
      const response = await this.axiosInstance.post('/api/payments/estimate-gas', {
        amount: this.amountToWei(paymentRequest.amount).toString(),
        recipient: paymentRequest.recipient,
      });

      return BigInt(response.data.gasEstimate);
    } catch (error) {
      throw this.createX402Error('NETWORK_ERROR', 'Failed to estimate gas', error);
    }
  }

  /**
   * Get current gas price
   */
  async getGasPrice(): Promise<bigint> {
    try {
      const response = await this.axiosInstance.get('/api/gas-price');
      return BigInt(response.data.gasPrice);
    } catch (error) {
      throw this.createX402Error('NETWORK_ERROR', 'Failed to fetch gas price', error);
    }
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<X402Config>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Get current configuration
   */
  getConfig(): X402Config {
    return { ...this.config };
  }
}
