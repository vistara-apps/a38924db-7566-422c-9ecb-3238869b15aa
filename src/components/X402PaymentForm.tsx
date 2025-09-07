'use client';

import React, { useState, useEffect } from 'react';
import { useX402Payment } from '@/hooks/useX402Payment';
import { X402PaymentRequest } from '@/types/x402';

interface X402PaymentFormProps {
  onPaymentSuccess?: (hash: string) => void;
  onPaymentError?: (error: any) => void;
  defaultRecipient?: string;
  defaultAmount?: string;
  defaultDescription?: string;
}

export function X402PaymentForm({
  onPaymentSuccess,
  onPaymentError,
  defaultRecipient = '',
  defaultAmount = '',
  defaultDescription = '',
}: X402PaymentFormProps) {
  const [formData, setFormData] = useState({
    recipient: defaultRecipient,
    amount: defaultAmount,
    description: defaultDescription,
  });
  
  const [estimatedGas, setEstimatedGas] = useState<string | null>(null);
  
  const {
    isLoading,
    error,
    paymentStatus,
    walletConnection,
    usdcBalance,
    makePayment,
    clearError,
    validatePaymentRequest,
    estimateGasCost,
  } = useX402Payment();

  // Update gas estimate when form data changes
  useEffect(() => {
    const estimateGas = async () => {
      if (formData.recipient && formData.amount && walletConnection) {
        try {
          const request: X402PaymentRequest = {
            recipient: formData.recipient,
            amount: formData.amount,
            currency: 'USDC',
            description: formData.description,
          };
          
          const isValid = await validatePaymentRequest(request);
          if (isValid) {
            const gas = await estimateGasCost(request);
            setEstimatedGas(gas);
          }
        } catch (err) {
          setEstimatedGas(null);
        }
      } else {
        setEstimatedGas(null);
      }
    };

    const timeoutId = setTimeout(estimateGas, 500); // Debounce
    return () => clearTimeout(timeoutId);
  }, [formData, walletConnection, validatePaymentRequest, estimateGasCost]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!walletConnection) {
      return;
    }

    try {
      const request: X402PaymentRequest = {
        recipient: formData.recipient,
        amount: formData.amount,
        currency: 'USDC',
        description: formData.description,
      };

      const response = await makePayment(request);
      onPaymentSuccess?.(response.transactionHash);
      
      // Reset form on success
      setFormData({
        recipient: '',
        amount: '',
        description: '',
      });
    } catch (err) {
      onPaymentError?.(err);
    }
  };

  if (!walletConnection) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Wallet Connection Required
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>Please connect your wallet to make payments.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Send USDC Payment</h2>
        <p className="text-sm text-gray-600">
          Using x402 protocol on Base network
        </p>
      </div>

      {/* Wallet Info */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Connected Wallet:</span>
          <span className="text-sm text-gray-900 font-mono">
            {walletConnection.address.slice(0, 6)}...{walletConnection.address.slice(-4)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">USDC Balance:</span>
          <span className="text-sm text-gray-900 font-semibold">
            {usdcBalance ? `${parseFloat(usdcBalance).toFixed(2)} USDC` : 'Loading...'}
          </span>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Payment Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Status */}
      {paymentStatus && (
        <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {paymentStatus.status === 'confirmed' ? (
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="animate-spin h-5 w-5 text-blue-400" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Payment {paymentStatus.status === 'confirmed' ? 'Confirmed' : 'Pending'}
              </h3>
              <div className="mt-1 text-sm text-blue-700">
                <p>
                  Confirmations: {paymentStatus.confirmations}/{paymentStatus.requiredConfirmations}
                </p>
                <p className="font-mono text-xs mt-1">
                  {paymentStatus.hash.slice(0, 10)}...{paymentStatus.hash.slice(-8)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-1">
            Recipient Address
          </label>
          <input
            type="text"
            id="recipient"
            name="recipient"
            value={formData.recipient}
            onChange={handleInputChange}
            placeholder="0x..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount (USDC)
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="0.00"
            step="0.000001"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description (Optional)
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Payment description..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Gas Estimate */}
        {estimatedGas && (
          <div className="text-sm text-gray-600">
            <p>Estimated gas cost: ~{parseFloat(estimatedGas).toFixed(6)} ETH</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !formData.recipient || !formData.amount}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </div>
          ) : (
            'Send Payment'
          )}
        </button>
      </form>
    </div>
  );
}
