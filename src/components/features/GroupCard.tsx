'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, Hash, Calendar } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn, formatDate, truncateText } from '@/lib/utils'
import type { GroupCardProps } from '@/types'

export function GroupCard({ 
  group, 
  variant = 'detailed', 
  onJoin, 
  isJoined = false 
}: GroupCardProps) {
  const handleJoin = () => {
    if (onJoin) {
      onJoin(group.groupId)
    }
  }

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-textPrimary truncate">
                  {group.name}
                </h3>
                <p className="text-sm text-textSecondary mt-1">
                  {truncateText(group.description, 80)}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-textSecondary">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{group.memberCount}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {group.category}
                  </Badge>
                </div>
              </div>
              <Button
                size="sm"
                variant={isJoined ? "secondary" : "primary"}
                onClick={handleJoin}
                className="ml-2 shrink-0"
              >
                {isJoined ? 'Joined' : 'Join'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl font-bold text-textPrimary">
                {group.name}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-xs">
                  <Hash className="w-3 h-3 mr-1" />
                  {group.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-textSecondary">
                  <Users className="w-4 h-4" />
                  <span>{group.memberCount} members</span>
                </div>
              </div>
            </div>
            <Button
              variant={isJoined ? "secondary" : "primary"}
              onClick={handleJoin}
              className="shrink-0"
            >
              {isJoined ? 'Joined' : 'Join Group'}
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-textSecondary leading-relaxed">
            {group.description}
          </p>
          
          {group.tags && group.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {group.tags.slice(0, 5).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {group.tags.length > 5 && (
                <Badge variant="secondary" className="text-xs">
                  +{group.tags.length - 5} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="pt-0 text-xs text-textSecondary">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Created {formatDate(group.createdAt)}</span>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}


