import { Menu, HelpCircle, User, Settings } from 'lucide-react'
import { Button, ThemeToggle } from '../ui'

interface HeaderProps {
  onMobileMenuToggle?: () => void
}

export default function Header({ onMobileMenuToggle }: HeaderProps) {
  return (
    <header className="h-16 border-b border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon-sm"
          onClick={onMobileMenuToggle}
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">HailuoAI</span>
        </div>
      </div>

      {/* Center - Navigation - Hide on small screens */}
      <nav className="hidden lg:flex items-center gap-1">
        <Button variant="ghost" className="text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800">
          Image to Video
        </Button>
        <Button variant="ghost" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
          Text to Video
        </Button>
        <Button variant="ghost" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
          Subject Reference
        </Button>
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2 lg:gap-3">
        <span className="text-gray-600 dark:text-gray-400 text-sm">75</span>
        <span className="text-gray-600 dark:text-gray-400 text-sm">Free trial</span>
        
        <ThemeToggle />
        
        <Button variant="ghost" size="icon-sm" className="hidden md:flex">
          <HelpCircle className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600 dark:text-gray-400" />
        </Button>
        
        <Button variant="ghost" size="icon-sm" className="hidden md:flex">
          <Settings className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600 dark:text-gray-400" />
        </Button>
        
        <Button variant="ghost" size="icon-sm">
          <User className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600 dark:text-gray-400" />
        </Button>
      </div>
    </header>
  )
}