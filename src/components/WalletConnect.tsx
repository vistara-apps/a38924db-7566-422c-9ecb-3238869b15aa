'use client';

import React from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';

export function WalletConnect() {
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          <div>
            <p className="text-sm font-medium text-green-800">
              Connected: {address.slice(0, 6)}...{address.slice(-4)}
            </p>
            <p className="text-xs text-green-600">Chain ID: {chainId}</p>
          </div>
        </div>
        <button
          onClick={() => disconnect()}
          className="px-3 py-1 text-sm text-red-600 hover:text-red-800 border border-red-300 hover:border-red-400 rounded-md transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">Connect Your Wallet</h3>
      <p className="text-sm text-gray-600">
        Choose a wallet to connect and start making payments with USDC on Base.
      </p>
      
      <div className="grid gap-3">
        {connectors.map((connector) => (
          <button
            key={connector.uid}
            onClick={() => connect({ connector })}
            disabled={isPending}
            className="flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">
                  {connector.name.charAt(0)}
                </span>
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900">{connector.name}</div>
                <div className="text-sm text-gray-500">
                  Connect using {connector.name}
                </div>
              </div>
            </div>
            
            {isPending ? (
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Supported Networks:</strong> Base mainnet and Base Sepolia testnet for USDC payments.
        </p>
      </div>
    </div>
  );
}
