import { createContext, useContext, useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '../../utils'
import type { ReactNode } from 'react'

interface SelectProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  className?: string
  children: ReactNode
}

interface SelectItemProps {
  value: string
  children: ReactNode
}

const SelectContext = createContext<{
  value: string
  onValueChange: (value: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
} | undefined>(undefined)

export function Select({ value, onValueChange, placeholder, className, children }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen }}>
      <div className={cn('relative', className)}>
        <button
          className="flex items-center justify-between w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-gray-100 text-sm hover:border-gray-400 dark:hover:border-gray-500 focus:border-blue-500 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{value || placeholder}</span>
          <ChevronDown className={cn('h-4 w-4 text-gray-500 dark:text-gray-400 transition-transform', isOpen && 'rotate-180')} />
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-20 max-h-60 overflow-auto">
              {children}
            </div>
          </>
        )}
      </div>
    </SelectContext.Provider>
  )
}

export function SelectItem({ value, children }: SelectItemProps) {
  const context = useContext(SelectContext)
  if (!context) {
    throw new Error('SelectItem must be used within Select')
  }

  const { value: selectedValue, onValueChange, setIsOpen } = context
  const isSelected = selectedValue === value

  return (
    <button
      className="flex items-center justify-between w-full px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      onClick={() => {
        onValueChange(value)
        setIsOpen(false)
      }}
    >
      <span className={cn('text-gray-700 dark:text-gray-300', isSelected && 'text-gray-900 dark:text-gray-100 font-medium')}>{children}</span>
      {isSelected && <Check className="h-4 w-4 text-blue-600" />}
    </button>
  )
}