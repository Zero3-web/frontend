import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { Button } from './Button'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggleTheme}
      className="transition-colors"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <Sun className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600 dark:text-gray-400" />
      ) : (
        <Moon className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600" />
      )}
    </Button>
  )
}