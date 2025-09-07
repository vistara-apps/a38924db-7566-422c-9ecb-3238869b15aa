'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, User, Hash, Calendar } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatRelativeTime, generateAvatarUrl } from '@/lib/utils'
import type { PostCardProps } from '@/types'

export function PostCard({ 
  post, 
  variant = 'withActions', 
  onLike, 
  onComment 
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [localLikes, setLocalLikes] = useState(post.likes)

  const handleLike = () => {
    if (onLike) {
      onLike(post.postId)
      setIsLiked(!isLiked)
      setLocalLikes(prev => isLiked ? prev - 1 : prev + 1)
    }
  }

  const handleComment = () => {
    if (onComment) {
      onComment(post.postId)
    }
  }

  const avatarUrl = post.user?.profilePicUrl || generateAvatarUrl(post.user?.displayName || 'Anonymous')

  if (variant === 'commentThread') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Card className="border-l-4 border-l-primary/20">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <img
                  src={avatarUrl}
                  alt={post.user?.displayName || 'User'}
                  className="w-8 h-8 rounded-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-textPrimary text-sm">
                    {post.user?.displayName || 'Anonymous'}
                  </span>
                  <span className="text-xs text-textSecondary">
                    {formatRelativeTime(post.createdAt)}
                  </span>
                  {post.group && (
                    <Badge variant="outline" className="text-xs">
                      <Hash className="w-3 h-3 mr-1" />
                      {post.group.name}
                    </Badge>
                  )}
                </div>
                <p className="text-textSecondary text-sm leading-relaxed">
                  {post.content}
                </p>
                <div className="flex items-center gap-4 mt-3 text-xs text-textSecondary">
                  <div className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    <span>{localLikes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>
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
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <img
                src={avatarUrl}
                alt={post.user?.displayName || 'User'}
                className="w-10 h-10 rounded-full"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-textPrimary">
                  {post.user?.displayName || 'Anonymous'}
                </span>
                <span className="text-sm text-textSecondary">
                  {formatRelativeTime(post.createdAt)}
                </span>
              </div>
              {post.group && (
                <Badge variant="outline" className="text-xs">
                  <Hash className="w-3 h-3 mr-1" />
                  {post.group.name}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-textPrimary leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </CardContent>
        
        {variant === 'withActions' && (
          <CardFooter className="pt-0">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLike}
                  className={`gap-2 ${isLiked ? 'text-red-500' : 'text-textSecondary'}`}
                >
                  <Heart 
                    className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} 
                  />
                  <span>{localLikes}</span>
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleComment}
                  className="gap-2 text-textSecondary"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments}</span>
                </Button>
              </div>
              
              <div className="flex items-center gap-1 text-xs text-textSecondary">
                <Calendar className="w-3 h-3" />
                <span>{formatRelativeTime(post.createdAt)}</span>
              </div>
            </div>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  )
}
