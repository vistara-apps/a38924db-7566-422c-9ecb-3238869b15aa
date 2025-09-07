'use client';

import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { X402PaymentRequest } from '@/types/x402';

interface X402PaymentFormProps {
  onPaymentSuccess?: (hash: string) => void;
  onPaymentError?: (error: any) => void;
}

export function X402PaymentForm({
  onPaymentSuccess,
  onPaymentError,
}: X402PaymentFormProps) {
  const { address, isConnected } = useAccount();
  const [formData, setFormData] = useState({
    recipient: '',
    amount: '',
    description: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected || !address) {
      onPaymentError?.({ message: 'Wallet not connected' });
      return;
    }

    setIsLoading(true);
    
    try {
      const request: X402PaymentRequest = {
        recipient: formData.recipient,
        amount: formData.amount,
        currency: 'USDC',
        description: formData.description,
      };

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockHash = '0x' + Math.random().toString(16).substr(2, 64);
      onPaymentSuccess?.(mockHash);
      
      // Reset form
      setFormData({ recipient: '', amount: '', description: '' });
    } catch (err) {
      onPaymentError?.(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">Please connect your wallet to make payments.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Send USDC Payment</h2>
      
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !formData.recipient || !formData.amount}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Send Payment'}
        </button>
      </form>
    </div>
  );
}
