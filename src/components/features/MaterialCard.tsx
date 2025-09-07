'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Calendar, User, Eye } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatFileSize, truncateText, extractFileExtension } from '@/lib/utils'
import type { MaterialCardProps } from '@/types'

export function MaterialCard({ 
  material, 
  variant = 'downloadable', 
  onDownload 
}: MaterialCardProps) {
  const handleDownload = () => {
    if (onDownload) {
      onDownload(material.materialId)
    }
  }

  const fileExtension = extractFileExtension(material.fileUrl)
  const fileIcon = getFileIcon(fileExtension)

  if (variant === 'preview') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  {fileIcon}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-textPrimary truncate">
                  {material.title}
                </h3>
                <p className="text-sm text-textSecondary mt-1">
                  {truncateText(material.description, 60)}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs text-textSecondary">
                  <div className="flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    <span>{material.downloads}</span>
                  </div>
                  {material.fileSize && (
                    <span>{formatFileSize(material.fileSize)}</span>
                  )}
                  <span className="uppercase font-mono">{fileExtension}</span>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleDownload}
                className="shrink-0"
              >
                <Eye className="w-4 h-4" />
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
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  {fileIcon}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-lg font-bold text-textPrimary">
                  {material.title}
                </CardTitle>
                <div className="flex items-center gap-2 mt-1 text-sm text-textSecondary">
                  {material.user && (
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{material.user.displayName}</span>
                    </div>
                  )}
                  <span>•</span>
                  <span className="uppercase font-mono text-xs">{fileExtension}</span>
                  {material.fileSize && (
                    <>
                      <span>•</span>
                      <span>{formatFileSize(material.fileSize)}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <Button
              onClick={handleDownload}
              className="shrink-0"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <p className="text-textSecondary leading-relaxed">
            {material.description}
          </p>
          
          {material.tags && material.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {material.tags.slice(0, 6).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {material.tags.length > 6 && (
                <Badge variant="secondary" className="text-xs">
                  +{material.tags.length - 6} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="pt-0 flex items-center justify-between text-xs text-textSecondary">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>Uploaded {formatDate(material.uploadDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="w-3 h-3" />
              <span>{material.downloads} downloads</span>
            </div>
          </div>
          {material.group && (
            <Badge variant="outline" className="text-xs">
              {material.group.name}
            </Badge>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}

function getFileIcon(extension: string) {
  const iconClass = "w-6 h-6 text-primary"
  
  switch (extension) {
    case 'pdf':
      return <FileText className={iconClass} />
    case 'doc':
    case 'docx':
      return <FileText className={iconClass} />
    case 'ppt':
    case 'pptx':
      return <FileText className={iconClass} />
    case 'xls':
    case 'xlsx':
      return <FileText className={iconClass} />
    case 'txt':
    case 'md':
      return <FileText className={iconClass} />
    default:
      return <FileText className={iconClass} />
  }
}
