import { useState, useCallback } from 'react'
import type { DragEvent, ChangeEvent } from 'react'

interface UseFileUploadOptions {
  accept?: string
  maxSize?: number // in bytes
  multiple?: boolean
}

interface FileUploadState {
  files: File[]
  isDragging: boolean
  error: string | null
  isUploading: boolean
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const { accept, maxSize = 10 * 1024 * 1024, multiple = false } = options
  
  const [state, setState] = useState<FileUploadState>({
    files: [],
    isDragging: false,
    error: null,
    isUploading: false,
  })

  const validateFile = useCallback((file: File): boolean => {
    if (maxSize && file.size > maxSize) {
      setState(prev => ({ ...prev, error: `File size exceeds ${maxSize / 1024 / 1024}MB limit` }))
      return false
    }

    if (accept) {
      const acceptedTypes = accept.split(',').map(type => type.trim())
      const isValidType = acceptedTypes.some(type => {
        if (type.startsWith('.')) {
          return file.name.toLowerCase().endsWith(type.toLowerCase())
        }
        return file.type.match(type)
      })
      
      if (!isValidType) {
        setState(prev => ({ ...prev, error: `File type not supported. Accepted: ${accept}` }))
        return false
      }
    }

    return true
  }, [accept, maxSize])

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles)
    const validFiles = fileArray.filter(validateFile)
    
    if (validFiles.length > 0) {
      setState(prev => ({
        ...prev,
        files: multiple ? [...prev.files, ...validFiles] : [validFiles[0]],
        error: null,
      }))
    }
  }, [multiple, validateFile])

  const removeFile = useCallback((index: number) => {
    setState(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }))
  }, [])

  const clearFiles = useCallback(() => {
    setState(prev => ({
      ...prev,
      files: [],
      error: null,
    }))
  }, [])

  const handleDragEnter = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setState(prev => ({ ...prev, isDragging: true }))
  }, [])

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setState(prev => ({ ...prev, isDragging: false }))
  }, [])

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setState(prev => ({ ...prev, isDragging: false }))
    
    const { files } = e.dataTransfer
    if (files) {
      addFiles(files)
    }
  }, [addFiles])

  const handleFileSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target
    if (files) {
      addFiles(files)
    }
    // Clear input value to allow selecting the same file again
    e.target.value = ''
  }, [addFiles])

  return {
    ...state,
    addFiles,
    removeFile,
    clearFiles,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
  }
}