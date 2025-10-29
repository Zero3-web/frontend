import { Monitor, Smartphone } from 'lucide-react'
import { Button } from '../ui'

interface MobileNavigationProps {
  activePanel: 'input' | 'preview'
  onPanelChange: (panel: 'input' | 'preview') => void
}

export default function MobileNavigation({ activePanel, onPanelChange }: MobileNavigationProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3">
      <div className="flex gap-2">
        <Button
          variant={activePanel === 'input' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onPanelChange('input')}
          className="flex-1"
        >
          <Smartphone className="h-4 w-4 mr-2" />
          Create
        </Button>
        <Button
          variant={activePanel === 'preview' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onPanelChange('preview')}
          className="flex-1"
        >
          <Monitor className="h-4 w-4 mr-2" />
          Preview
        </Button>
      </div>
    </div>
  )
}