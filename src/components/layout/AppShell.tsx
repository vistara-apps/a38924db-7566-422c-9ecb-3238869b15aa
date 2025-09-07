'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Home, Users, FileText, Calendar, Search, Plus, User, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn, generateAvatarUrl } from '@/lib/utils'
import { useUser, useIsAuthenticated } from '@/store/useAppStore'

interface AppShellProps {
  children: React.ReactNode
  variant?: 'default' | 'glass'
  currentPage?: 'home' | 'groups' | 'materials' | 'events' | 'profile'
}

export function AppShell({ 
  children, 
  variant = 'default',
  currentPage = 'home'
}: AppShellProps) {
  const user = useUser()
  const isAuthenticated = useIsAuthenticated()

  const navigation = [
    { name: 'Home', href: '/', icon: Home, key: 'home' },
    { name: 'Groups', href: '/groups', icon: Users, key: 'groups' },
    { name: 'Materials', href: '/materials', icon: FileText, key: 'materials' },
    { name: 'Events', href: '/events', icon: Calendar, key: 'events' },
  ]

  const avatarUrl = user?.profilePicUrl || generateAvatarUrl(user?.displayName || 'User')

  return (
    <div className={cn(
      'min-h-screen bg-bg',
      variant === 'glass' && 'backdrop-blur-sm bg-bg/80'
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-textPrimary">
              CampusConnect
            </span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textSecondary" />
              <input
                type="text"
                placeholder="Search groups, materials, events..."
                className="w-full pl-10 pr-4 py-2 bg-bg border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="w-5 h-5" />
            </Button>
            
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon">
                  <Plus className="w-5 h-5" />
                </Button>
                
                <div className="flex items-center gap-2">
                  <img
                    src={avatarUrl}
                    alt={user?.displayName || 'User'}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="hidden md:block text-sm font-medium text-textPrimary">
                    {user?.displayName}
                  </span>
                </div>
              </div>
            ) : (
              <Button>Connect Wallet</Button>
            )}
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation - Desktop */}
        <aside className="hidden md:flex w-64 flex-col border-r bg-surface/50">
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = currentPage === item.key
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-accent'
                  )}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </motion.a>
              )
            })}
          </nav>

          {/* Sidebar Footer */}
          {isAuthenticated && (
            <div className="p-4 border-t">
              <div className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                <img
                  src={avatarUrl}
                  alt={user?.displayName || 'User'}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-textPrimary truncate">
                    {user?.displayName}
                  </p>
                  <p className="text-xs text-textSecondary truncate">
                    {user?.bio || 'Student'}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="container py-6">
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navigation - Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t">
        <nav className="flex items-center justify-around py-2">
          {navigation.map((item) => {
            const isActive = currentPage === item.key
            return (
              <motion.a
                key={item.name}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium',
                  isActive
                    ? 'text-primary'
                    : 'text-textSecondary'
                )}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </motion.a>
            )
          })}
          
          {isAuthenticated && (
            <motion.a
              href="/profile"
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium',
                currentPage === 'profile'
                  ? 'text-primary'
                  : 'text-textSecondary'
              )}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={avatarUrl}
                alt="Profile"
                className="w-5 h-5 rounded-full"
              />
              Profile
            </motion.a>
          )}
        </nav>
      </div>

      {/* Mobile padding for bottom nav */}
      <div className="md:hidden h-16" />
    </div>
  )
}
