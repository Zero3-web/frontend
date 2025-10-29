import { useRef, useEffect } from 'react'
import { Upload, X, FileImage } from 'lucide-react'
import { Button } from '../ui'
import { useFileUpload } from '../../hooks/useFileUpload'
import { cn } from '../../utils'

interface FileUploadProps {
  accept?: string
  maxSize?: number
  multiple?: boolean
  onFilesChange?: (files: File[]) => void
  title?: string
  description?: string
  className?: string
}

export function FileUpload({
  accept = 'image/*',
  maxSize = 10 * 1024 * 1024,
  multiple = false,
  onFilesChange,
  title = 'Upload files',
  description = 'Drag and drop files here, or click to select',
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  
  const {
    files,
    isDragging,
    error,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
    removeFile,
  } = useFileUpload({ accept, maxSize, multiple })

  useEffect(() => {
    onFilesChange?.(files)
  }, [files, onFilesChange])

  const handleClick = () => {
    inputRef.current?.click()
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Upload Area */}
      <div
        className={cn(
          'border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer',
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
            <Upload className="h-8 w-8 text-gray-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm mb-4">{description}</p>
            <Button variant="outline" type="button">
              Choose Files
            </Button>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Selected Files:</h4>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200"
              >
                <FileImage className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 text-sm truncate">{file.name}</p>
                  <p className="text-gray-500 text-xs">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(index)
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}