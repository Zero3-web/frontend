import Header from './Header'
import Sidebar from './Sidebar'
import InputPanel from './InputPanel'
import PreviewPanel from './PreviewPanel'
import MobileNavigation from './MobileNavigation'
import { useState } from 'react'

export default function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activePanel, setActivePanel] = useState<'input' | 'preview'>('input')

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      <Header onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <MobileNavigation 
              activePanel={activePanel} 
              onPanelChange={setActivePanel}
            />
          </div>

          {/* Desktop Layout: Two panels side by side */}
          <div className="hidden lg:flex lg:flex-1">
            {/* Left Panel - Input */}
            <div className="flex-1 min-w-[500px] border-r border-gray-200 dark:border-gray-700">
              <InputPanel />
            </div>
            
            {/* Right Panel - Preview - Slightly bigger than before */}
            <div className="w-80 min-w-[320px]">
              <PreviewPanel />
            </div>
          </div>

          {/* Mobile Layout: Single panel with toggle */}
          <div className="flex-1 lg:hidden">
            <div className={`h-full ${activePanel === 'input' ? 'block' : 'hidden'}`}>
              <InputPanel />
            </div>
            <div className={`h-full ${activePanel === 'preview' ? 'block' : 'hidden'}`}>
              <PreviewPanel />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-50 lg:hidden">
            <div className="p-4">
              <h3 className="text-gray-900 dark:text-white font-medium mb-4">Navigation</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  Video Generation
                </button>
                <button className="w-full text-left px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  Image Generation
                </button>
                <button className="w-full text-left px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  My Projects
                </button>
                <button className="w-full text-left px-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}