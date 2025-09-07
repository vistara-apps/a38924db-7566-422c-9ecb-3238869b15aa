import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CampusConnect Hub - x402 Payments',
  description: 'CampusConnect Hub with x402 payment flow implementation using USDC on Base',
  keywords: ['x402', 'payments', 'USDC', 'Base', 'blockchain', 'wagmi'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm border-b">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  <div className="flex items-center">
                    <h1 className="text-xl font-semibold text-gray-900">
                      CampusConnect Hub
                    </h1>
                    <span className="ml-2 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      x402 Payments
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      Powered by Base & USDC
                    </span>
                  </div>
                </div>
              </div>
            </header>
            
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
              {children}
            </main>
            
            <footer className="bg-white border-t mt-12">
              <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    © 2024 CampusConnect Hub. Built with x402 protocol.
                  </p>
                  <div className="flex space-x-4 text-sm text-gray-500">
                    <a href="#" className="hover:text-gray-700">Documentation</a>
                    <a href="#" className="hover:text-gray-700">Support</a>
                    <a href="#" className="hover:text-gray-700">GitHub</a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
