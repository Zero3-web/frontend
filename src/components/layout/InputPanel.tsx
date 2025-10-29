import { Tabs, TabsList, TabsTrigger, TabsContent, Card, CardContent, Button, Select, SelectItem, FileUpload, TextareaWithCounter } from '../ui'
import { Image, FileText, Wand2, Info } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useNotifications } from '../../context/NotificationContext'

export default function InputPanel() {
  const { state, dispatch } = useApp()

  return (
    <div className="h-full bg-gray-50 dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Tabs Header */}
      <div className="p-3 sm:p-4 lg:p-6 pb-3 sm:pb-4 flex-shrink-0">
        <Tabs value={state.currentTab} onValueChange={(value) => dispatch({ type: 'SET_CURRENT_TAB', payload: value })}>
          <TabsList className="w-full grid grid-cols-3 lg:flex">
            <TabsTrigger value="image-to-video" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
              <Image className="h-3 w-3 lg:h-4 lg:w-4" />
              <span className="hidden sm:inline">Image to Video</span>
              <span className="sm:hidden">Image</span>
            </TabsTrigger>
            <TabsTrigger value="text-to-video" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
              <FileText className="h-3 w-3 lg:h-4 lg:w-4" />
              <span className="hidden sm:inline">Text to Video</span>
              <span className="sm:hidden">Text</span>
            </TabsTrigger>
            <TabsTrigger value="subject-reference" className="flex items-center gap-1 lg:gap-2 text-xs lg:text-sm">
              <Wand2 className="h-3 w-3 lg:h-4 lg:w-4" />
              <span className="hidden sm:inline">Subject Reference</span>
              <span className="sm:hidden">Subject</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="image-to-video">
            <ImageToVideoContent />
          </TabsContent>
          
          <TabsContent value="text-to-video">
            <TextToVideoContent />
          </TabsContent>
          
          <TabsContent value="subject-reference">
            <SubjectReferenceContent />
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Controls */}
      <div className="mt-auto p-4 lg:p-6 pt-0 space-y-4">
        <BottomControls />
      </div>
    </div>
  )
}

function BottomControls() {
  const { state, dispatch } = useApp()
  const { addNotification } = useNotifications()

  const handleGenerate = async () => {
    // Start generation
    dispatch({ type: 'SET_GENERATION_STATE', payload: { isGenerating: true, progress: 0 } })
    
    addNotification({
      type: 'info',
      title: 'Generation Started',
      message: 'Your video is being generated. This may take a few minutes.',
      duration: 3000,
    })

    // Simulate progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 500))
      dispatch({ type: 'SET_GENERATION_STATE', payload: { progress: i } })
    }

    // Complete generation
    dispatch({ type: 'SET_GENERATION_STATE', payload: { isGenerating: false, progress: 100 } })
    
    addNotification({
      type: 'success',
      title: 'Video Generated Successfully!',
      message: 'Your video is ready to view.',
      duration: 5000,
    })
  }

  return (
    <>
      {/* Model and Settings */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="flex-1">
          <Select 
            value={state.settings.model} 
            onValueChange={(value) => dispatch({ type: 'UPDATE_SETTINGS', payload: { model: value } })}
          >
            <SelectItem value="Hailuo 02">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">H</span>
                </div>
                <span>Hailuo 02</span>
                <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full ml-auto">NEW</span>
              </div>
            </SelectItem>
            <SelectItem value="Hailuo 01">Hailuo 01</SelectItem>
          </Select>
        </div>
        
        <div className="flex gap-2 sm:gap-4">
          <Select 
            value={state.settings.resolution} 
            onValueChange={(value) => dispatch({ type: 'UPDATE_SETTINGS', payload: { resolution: value } })}
            className="flex-1 sm:min-w-[100px]"
          >
            <SelectItem value="480p">480p</SelectItem>
            <SelectItem value="720p">720p</SelectItem>
            <SelectItem value="768p">768p</SelectItem>
            <SelectItem value="1080p">1080p</SelectItem>
          </Select>
          
          <Select 
            value={`${state.settings.duration}s`} 
            onValueChange={(value) => dispatch({ type: 'UPDATE_SETTINGS', payload: { duration: parseInt(value) } })}
            className="flex-1 sm:min-w-[80px]"
          >
            <SelectItem value="3s">3s</SelectItem>
            <SelectItem value="6s">6s</SelectItem>
            <SelectItem value="10s">10s</SelectItem>
          </Select>
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <Select 
          value={`Quantity: ${state.settings.quantity}`} 
          onValueChange={(value) => dispatch({ type: 'UPDATE_SETTINGS', payload: { quantity: parseInt(value.split(': ')[1]) } })}
          className="w-full sm:min-w-[120px] sm:w-auto"
        >
          <SelectItem value="Quantity: 1">Quantity: 1</SelectItem>
          <SelectItem value="Quantity: 2">Quantity: 2</SelectItem>
          <SelectItem value="Quantity: 4">Quantity: 4</SelectItem>
        </Select>
        
        <Button 
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium relative overflow-hidden"
          onClick={handleGenerate}
          disabled={state.generationState.isGenerating}
        >
          {state.generationState.isGenerating ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Generating... {state.generationState.progress}%</span>
            </div>
          ) : (
            '✨ 25'
          )}
          
          {/* Progress Bar */}
          {state.generationState.isGenerating && (
            <div 
              className="absolute bottom-0 left-0 h-1 bg-white/30 transition-all duration-300"
              style={{ width: `${state.generationState.progress}%` }}
            />
          )}
        </Button>
      </div>
    </>
  )
}

function ImageToVideoContent() {
  const handleFilesChange = (_files: File[]) => {
    // Here you would typically update the app state with the selected files
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <FileUpload
        accept="image/*"
        title="Upload an image"
        description="Drag and drop an image here, or click to select"
        onFilesChange={handleFilesChange}
      />

      {/* Camera Movement Instructions */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600">
                You can enhance camera movement by inputting natural language or inserting instructions.{' '}
                <span className="text-blue-600 cursor-pointer hover:underline">
                  Learn how to control camera movements
                </span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prompt Input */}
      <TextareaWithCounter
        label="Prompt (Optional)"
        placeholder="Describe the motion or camera movement you want..."
        maxLength={2000}
        className="h-24"
      />
    </div>
  )
}

function TextToVideoContent() {
  return (
    <div className="space-y-6">
      {/* Main Prompt Input */}
      <TextareaWithCounter
        label="Prompt"
        placeholder="Las jirafas solo duermen 20 minutos al día. Veinte minutos en total, divididos en siestas de 5 minutos."
        maxLength={2000}
        className="h-32"
      />

      {/* Camera Movement Instructions */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600">
                You can enhance camera movement by inputting natural language or inserting instructions.{' '}
                <span className="text-blue-600 cursor-pointer hover:underline">
                  Learn how to control camera movements
                </span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SubjectReferenceContent() {
  const handleFilesChange = (_files: File[]) => {
    // Handle reference files selection
  }

  return (
    <div className="space-y-6">
      <FileUpload
        accept="image/*"
        title="Subject Reference"
        description="Upload a reference image for your subject"
        onFilesChange={handleFilesChange}
      />
      
      <TextareaWithCounter
        label="Description (Optional)"
        placeholder="Describe the subject or any specific requirements..."
        maxLength={1000}
        className="h-24"
      />
    </div>
  )
}