import { Video, Image, Sparkles, Settings, History } from 'lucide-react'

export default function Sidebar() {
  const navItems = [
    { icon: Video, active: true },
    { icon: Image, active: false },
    { icon: Sparkles, active: false },
  ]

  return (
    <div className="w-16 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col items-center py-4">
      {/* Navigation Items */}
      <div className="flex flex-col gap-2">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`
              w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200
              ${item.active 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }
            `}
          >
            <item.icon className="h-5 w-5" />
          </button>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom Items */}
      <div className="flex flex-col gap-2">
        <button className="w-10 h-10 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          <History className="h-5 w-5" />
        </button>
        <button className="w-10 h-10 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          <Settings className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}