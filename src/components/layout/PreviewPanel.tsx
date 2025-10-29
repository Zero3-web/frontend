import { Card, CardContent, Button } from '../ui'
import { Heart, MoreHorizontal, Download, Share, RotateCcw, Grid3X3 } from 'lucide-react'

export default function PreviewPanel() {
  return (
    <div className="h-full bg-white dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-2 lg:p-3 pb-2 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 lg:gap-2">
            <button className="p-1 lg:p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <Heart className="h-3 w-3 lg:h-4 lg:w-4 text-gray-600 dark:text-gray-400" />
            </button>
            <span className="text-gray-900 dark:text-white font-medium text-xs lg:text-sm">Favorites</span>
          </div>
          <div className="flex items-center gap-1">
            <select className="text-xs bg-transparent text-gray-600 dark:text-gray-400 border-none outline-none">
              <option>All</option>
            </select>
            <button className="p-1 lg:p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <Grid3X3 className="h-3 w-3 lg:h-4 lg:w-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-2 pt-0 overflow-auto">
        <Card className="h-full bg-gray-50/50 dark:bg-gray-800/50">
          <CardContent className="h-full p-2">
            {/* Video Preview Area */}
            <div className="space-y-2">
              <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&h=450&fit=crop"
                  alt="Giraffe preview"
                  className="w-full h-full object-cover"
                />
                
                {/* Video Controls Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button className="w-12 h-12 lg:w-16 lg:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[8px] lg:border-l-[12px] border-l-white border-y-[6px] lg:border-y-[8px] border-y-transparent ml-1"></div>
                  </button>
                </div>
                
                {/* Time indicator */}
                <div className="absolute bottom-2 lg:bottom-3 left-2 lg:left-3 bg-black/60 text-white text-xs lg:text-sm px-2 py-1 rounded">
                  00:06
                </div>
                
                {/* Watermark */}
                <div className="absolute bottom-2 lg:bottom-3 right-2 lg:right-3 flex items-center gap-2 text-white/70 text-xs">
                  <span>HAILUO.AI</span>
                </div>
              </div>

              {/* Video Info */}
              <div className="space-y-2">
                {/* Prompt */}
                <div>
                  <h3 className="text-gray-900 dark:text-white font-medium mb-1 text-xs">Prompt</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">
                    Las jirafas solo duermen 20 minutos al día. Veinte minutos en total, divididos en siestas de 5 minutos.
                  </p>
                </div>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 dark:text-gray-400">T2V-02</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 hidden sm:inline">Enable Optimization</span>
                    <span className="text-gray-500 dark:text-gray-400 sm:hidden">Optimized</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400">768P</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 lg:gap-3 pt-2">
                  <Button variant="default" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
                    <RotateCcw className="h-3 w-3 lg:h-4 lg:w-4" />
                    <span className="hidden sm:inline">Recreate</span>
                    <span className="sm:hidden">Redo</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 lg:h-10 lg:w-10">
                    <Download className="h-3 w-3 lg:h-4 lg:w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 lg:h-10 lg:w-10">
                    <Share className="h-3 w-3 lg:h-4 lg:w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 lg:h-10 lg:w-10">
                    <MoreHorizontal className="h-3 w-3 lg:h-4 lg:w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}