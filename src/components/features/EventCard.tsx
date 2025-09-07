'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, Clock, Globe } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDateTime, truncateText } from '@/lib/utils'
import type { EventCardProps } from '@/types'

export function EventCard({ 
  event, 
  variant = 'upcoming', 
  onRegister, 
  isRegistered = false 
}: EventCardProps) {
  const handleRegister = () => {
    if (onRegister) {
      onRegister(event.eventId)
    }
  }

  const eventDate = new Date(event.dateTime)
  const isUpcoming = eventDate > new Date()
  const isPast = variant === 'past' || !isUpcoming

  if (variant === 'past') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Card className="hover:shadow-lg transition-shadow opacity-75">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-textPrimary truncate">
                  {event.title}
                </h3>
                <p className="text-sm text-textSecondary mt-1">
                  {truncateText(event.description, 80)}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-textSecondary">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDateTime(event.dateTime)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{event.isVirtual ? 'Virtual' : event.location}</span>
                  </div>
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                Past Event
              </Badge>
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
                {event.title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={isUpcoming ? "default" : "secondary"} className="text-xs">
                  {isUpcoming ? 'Upcoming' : 'Past Event'}
                </Badge>
                {event.isVirtual && (
                  <Badge variant="outline" className="text-xs">
                    <Globe className="w-3 h-3 mr-1" />
                    Virtual
                  </Badge>
                )}
              </div>
            </div>
            {isUpcoming && (
              <Button
                variant={isRegistered ? "secondary" : "primary"}
                onClick={handleRegister}
                className="shrink-0"
              >
                {isRegistered ? 'Registered' : 'Register'}
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-textSecondary leading-relaxed mb-4">
            {event.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-textSecondary">
              <Calendar className="w-4 h-4 text-primary" />
              <div>
                <div className="font-medium text-textPrimary">
                  {formatDateTime(event.dateTime)}
                </div>
                <div className="text-xs">
                  {isUpcoming ? 'Upcoming' : 'Past event'}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-textSecondary">
              <MapPin className="w-4 h-4 text-primary" />
              <div>
                <div className="font-medium text-textPrimary">
                  {event.isVirtual ? 'Virtual Event' : event.location}
                </div>
                <div className="text-xs">
                  {event.isVirtual ? 'Online participation' : 'In-person event'}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-textSecondary">
              <Users className="w-4 h-4 text-primary" />
              <div>
                <div className="font-medium text-textPrimary">
                  {event.organizer}
                </div>
                <div className="text-xs">Organizer</div>
              </div>
            </div>
            
            {event.maxAttendees && (
              <div className="flex items-center gap-2 text-textSecondary">
                <Clock className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-medium text-textPrimary">
                    {event.currentAttendees || 0} / {event.maxAttendees}
                  </div>
                  <div className="text-xs">Attendees</div>
                </div>
              </div>
            )}
          </div>
          
          {event.tags && event.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {event.tags.slice(0, 5).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {event.tags.length > 5 && (
                <Badge variant="secondary" className="text-xs">
                  +{event.tags.length - 5} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>
        
        {isUpcoming && event.maxAttendees && (
          <CardFooter className="pt-0">
            <div className="w-full">
              <div className="flex justify-between text-xs text-textSecondary mb-2">
                <span>Registration Progress</span>
                <span>
                  {event.currentAttendees || 0} / {event.maxAttendees} spots filled
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      ((event.currentAttendees || 0) / event.maxAttendees) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  )
}
