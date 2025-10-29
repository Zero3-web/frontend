import { useState } from 'react'
import { cn } from '../../utils'
import type { TextareaHTMLAttributes, ChangeEvent } from 'react'

interface TextareaWithCounterProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  maxLength: number
  label?: string
  helperText?: string
  error?: string
}

export function TextareaWithCounter({
  maxLength,
  label,
  helperText,
  error,
  className,
  ...props
}: TextareaWithCounterProps) {
  const [value, setValue] = useState(props.defaultValue || '')
  
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    if (newValue.length <= maxLength) {
      setValue(newValue)
      props.onChange?.(e)
    }
  }

  const currentLength = typeof value === 'string' ? value.length : 0

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {label}
        </label>
      )}
      
      <div className="relative">
        <textarea
          {...props}
          value={value}
          onChange={handleChange}
          maxLength={maxLength}
          className={cn(
            'w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500 focus:outline-none resize-none transition-colors',
            error && 'border-red-500 focus:border-red-500',
            className
          )}
        />
      </div>
      
      <div className="flex justify-between items-center text-xs">
        <div>
          {error && <span className="text-red-500">{error}</span>}
          {!error && helperText && <span className="text-gray-500 dark:text-gray-400">{helperText}</span>}
        </div>
        <span className={cn(
          'text-gray-500 dark:text-gray-400',
          currentLength === maxLength && 'text-yellow-600 dark:text-yellow-500'
        )}>
          {currentLength}/{maxLength}
        </span>
      </div>
    </div>
  )
}