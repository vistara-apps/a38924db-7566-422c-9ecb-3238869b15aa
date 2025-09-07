'use client'

import { useState } from 'react'
import { 
  AcademicCapIcon, 
  UserGroupIcon, 
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  MapPinIcon,
  BellIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
  CreditCardIcon
} from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'
import { useAccount } from 'wagmi'
import { WalletConnect } from '@/components/WalletConnect'
import { X402PaymentForm } from '@/components/X402PaymentForm'

const navigation = [
  { name: 'Dashboard', href: '#', current: true },
  { name: 'Communities', href: '#', current: false },
  { name: 'Events', href: '#', current: false },
  { name: 'Resources', href: '#', current: false },
  { name: 'Messages', href: '#', current: false },
]

const features = [
  {
    name: 'Study Groups',
    description: 'Join or create study groups for your courses and collaborate with classmates.',
    icon: UserGroupIcon,
    color: 'bg-primary-500',
  },
  {
    name: 'Campus Events',
    description: 'Discover and attend events happening around your campus.',
    icon: CalendarDaysIcon,
    color: 'bg-secondary-500',
  },
  {
    name: 'Academic Resources',
    description: 'Access shared notes, study materials, and academic support.',
    icon: BookOpenIcon,
    color: 'bg-accent-500',
  },
  {
    name: 'Campus Navigation',
    description: 'Find your way around campus with interactive maps and directions.',
    icon: MapPinIcon,
    color: 'bg-orange-500',
  },
  {
    name: 'Real-time Chat',
    description: 'Connect with peers through instant messaging and group chats.',
    icon: ChatBubbleLeftRightIcon,
    color: 'bg-purple-500',
  },
  {
    name: 'Smart Notifications',
    description: 'Stay updated with personalized notifications about your interests.',
    icon: BellIcon,
    color: 'bg-pink-500',
  },
]

const stats = [
  { name: 'Active Students', value: '12,000+' },
  { name: 'Study Groups', value: '450+' },
  { name: 'Campus Events', value: '200+' },
  { name: 'Universities', value: '25+' },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="backdrop-blur-glass border-b border-gray-200 sticky top-0 z-50">
        <div className="container-max section-padding">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center">
                  <AcademicCapIcon className="h-8 w-8 text-primary-600" />
                  <span className="ml-2 text-xl font-display font-bold text-gray-900">
                    CampusConnect
                  </span>
                </div>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex items-baseline space-x-4">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        item.current
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button className="btn-secondary">Sign In</button>
              <button className="btn-primary">Get Started</button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    item.current
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 pb-3 border-t border-gray-200">
                <div className="flex items-center px-3 space-x-3">
                  <button className="btn-secondary w-full">Sign In</button>
                  <button className="btn-primary w-full">Get Started</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
              Connect, Collaborate, and{' '}
              <span className="text-gradient">Thrive</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join the ultimate campus networking platform where students connect, 
              share resources, and build lasting relationships that extend beyond graduation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-3">
                Join Your Campus
              </button>
              <button className="btn-secondary text-lg px-8 py-3">
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding py-16 bg-white">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding py-20">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover powerful features designed to enhance your campus experience 
              and academic journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-hover group"
              >
                <div className={`inline-flex p-3 rounded-lg ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.name}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* x402 Payments Section */}
      <section className="section-padding py-20 bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
                <CreditCardIcon className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
                x402 Payment Integration
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience seamless USDC payments on Base using the x402 protocol. 
                Connect your wallet and start making secure, fast transactions.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Wallet Connection / Payment Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <PaymentSection />
            </motion.div>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                x402 Payment Features
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Wagmi Integration</h4>
                    <p className="text-gray-600">Built with wagmi useWalletClient for seamless wallet connectivity</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">USDC on Base</h4>
                    <p className="text-gray-600">Native USDC support on Base network for fast, low-cost transactions</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Transaction Confirmations</h4>
                    <p className="text-gray-600">Real-time confirmation tracking with configurable confirmation requirements</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Error Handling</h4>
                    <p className="text-gray-600">Comprehensive error handling for all payment scenarios</p>
                  </div>
                </div>
              </div>

              {/* Network Info */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-4">Network Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Network:</span>
                    <span className="font-medium text-gray-900">Base</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Token:</span>
                    <span className="font-medium text-gray-900">USDC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Protocol:</span>
                    <span className="font-medium text-gray-900">x402</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confirmations:</span>
                    <span className="font-medium text-gray-900">3 blocks</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding py-20 bg-gradient-primary">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to transform your campus experience?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of students who are already connecting, 
              collaborating, and succeeding together.
            </p>
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg text-lg transition-colors duration-200">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-padding py-12 bg-gray-900 text-white">
        <div className="container-max">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <AcademicCapIcon className="h-8 w-8 text-primary-400" />
              <span className="ml-2 text-xl font-display font-bold">
                CampusConnect
              </span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 CampusConnect Hub. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function PaymentSection() {
  const { isConnected } = useAccount()
  const [paymentHistory, setPaymentHistory] = useState<string[]>([])

  const handlePaymentSuccess = (hash: string) => {
    setPaymentHistory(prev => [hash, ...prev])
    console.log('Payment successful:', hash)
  }

  const handlePaymentError = (error: any) => {
    console.error('Payment failed:', error)
  }

  return (
    <div className="space-y-6">
      {!isConnected ? (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <WalletConnect />
        </div>
      ) : (
        <X402PaymentForm
          onPaymentSuccess={handlePaymentSuccess}
          onPaymentError={handlePaymentError}
        />
      )}

      {/* Payment History */}
      {paymentHistory.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Payments
          </h3>
          <div className="space-y-3">
            {paymentHistory.slice(0, 3).map((hash, index) => (
              <div key={hash} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm font-mono text-gray-600">
                    {hash.slice(0, 10)}...{hash.slice(-8)}
                  </span>
                </div>
                <a
                  href={`https://basescan.org/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  View →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
