'use client'

import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, FileText, Calendar, ArrowRight } from 'lucide-react'
import { AppShell } from '@/components/layout/AppShell'
import { GroupCard } from '@/components/features/GroupCard'
import { MaterialCard } from '@/components/features/MaterialCard'
import { EventCard } from '@/components/features/EventCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store/useAppStore'

// Mock data for demonstration
const mockGroups = [
  {
    groupId: '1',
    name: 'Computer Science Study Group',
    description: 'A community for CS students to share resources, discuss algorithms, and collaborate on projects.',
    category: 'Computer Science',
    memberCount: 234,
    createdAt: '2024-01-15T10:00:00Z',
    tags: ['algorithms', 'programming', 'data structures', 'leetcode']
  },
  {
    groupId: '2',
    name: 'Mathematics Tutoring Circle',
    description: 'Get help with calculus, linear algebra, and advanced mathematics topics.',
    category: 'Mathematics',
    memberCount: 156,
    createdAt: '2024-01-20T14:30:00Z',
    tags: ['calculus', 'linear algebra', 'statistics']
  },
  {
    groupId: '3',
    name: 'Pre-Med Study Network',
    description: 'Support network for pre-medical students preparing for MCAT and medical school applications.',
    category: 'Pre-Medicine',
    memberCount: 89,
    createdAt: '2024-02-01T09:15:00Z',
    tags: ['mcat', 'biology', 'chemistry', 'medical school']
  }
]

const mockMaterials = [
  {
    materialId: '1',
    title: 'Data Structures Cheat Sheet',
    description: 'Comprehensive guide covering arrays, linked lists, trees, and graphs with time complexities.',
    fileUrl: 'https://example.com/ds-cheatsheet.pdf',
    tags: ['data structures', 'algorithms', 'computer science'],
    uploadDate: '2024-01-25T16:20:00Z',
    downloads: 45,
    userId: 'user1',
    groupId: '1'
  },
  {
    materialId: '2',
    title: 'Calculus II Practice Problems',
    description: 'Collection of integration problems with step-by-step solutions.',
    fileUrl: 'https://example.com/calc2-problems.pdf',
    tags: ['calculus', 'integration', 'mathematics'],
    uploadDate: '2024-02-10T11:45:00Z',
    downloads: 32,
    userId: 'user2',
    groupId: '2'
  }
]

const mockEvents = [
  {
    eventId: '1',
    title: 'Tech Career Fair 2024',
    description: 'Meet with top tech companies and explore internship and full-time opportunities.',
    dateTime: '2024-03-15T10:00:00Z',
    location: 'Student Union Building',
    organizer: 'Career Services',
    tags: ['career', 'tech', 'networking'],
    isVirtual: false,
    maxAttendees: 500,
    currentAttendees: 234
  },
  {
    eventId: '2',
    title: 'Study Group: Algorithms Workshop',
    description: 'Interactive workshop covering dynamic programming and graph algorithms.',
    dateTime: '2024-03-20T19:00:00Z',
    location: 'Virtual',
    organizer: 'CS Study Group',
    tags: ['algorithms', 'programming', 'workshop'],
    isVirtual: true,
    maxAttendees: 50,
    currentAttendees: 23
  }
]

export default function HomePage() {
  const { setGroups, setMaterials, setEvents } = useAppStore()

  useEffect(() => {
    // Load mock data
    setGroups(mockGroups)
    setMaterials(mockMaterials)
    setEvents(mockEvents)
  }, [setGroups, setMaterials, setEvents])

  const stats = [
    { label: 'Active Groups', value: '150+', icon: Users, color: 'text-blue-600' },
    { label: 'Study Materials', value: '2.5K+', icon: FileText, color: 'text-green-600' },
    { label: 'Upcoming Events', value: '25', icon: Calendar, color: 'text-purple-600' },
    { label: 'Active Students', value: '5K+', icon: TrendingUp, color: 'text-orange-600' },
  ]

  return (
    <AppShell currentPage="home">
      <div className="space-y-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <h1 className="text-display mb-4">
            Welcome to CampusConnect Hub
          </h1>
          <p className="text-body max-w-2xl mx-auto mb-8">
            Your decentralized platform for connecting with academic communities, 
            sharing study materials, and discovering campus opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              Explore Groups
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg">
              Browse Materials
            </Button>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={stat.label}>
                <CardContent className="p-6 text-center">
                  <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-textPrimary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-textSecondary">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* Popular Groups */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Popular Groups</h2>
            <Button variant="ghost" className="gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockGroups.map((group) => (
              <GroupCard
                key={group.groupId}
                group={group}
                variant="compact"
                onJoin={(groupId) => console.log('Join group:', groupId)}
              />
            ))}
          </div>
        </motion.section>

        {/* Recent Materials */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Recent Study Materials</h2>
            <Button variant="ghost" className="gap-2">
              Browse All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockMaterials.map((material) => (
              <MaterialCard
                key={material.materialId}
                material={material}
                variant="preview"
                onDownload={(materialId) => console.log('Download material:', materialId)}
              />
            ))}
          </div>
        </motion.section>

        {/* Upcoming Events */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Upcoming Events</h2>
            <Button variant="ghost" className="gap-2">
              View Calendar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockEvents.map((event) => (
              <EventCard
                key={event.eventId}
                event={event}
                variant="upcoming"
                onRegister={(eventId) => console.log('Register for event:', eventId)}
              />
            ))}
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center py-12"
        >
          <Card className="gradient-primary text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Connect with Your Academic Community?
              </h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Join thousands of students already using CampusConnect to enhance 
                their academic journey through collaboration and resource sharing.
              </p>
              <Button size="lg" variant="secondary">
                Get Started Today
              </Button>
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </AppShell>
  )
}
