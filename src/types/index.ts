export interface VideoProject {
  id: string
  title: string
  prompt: string
  type: 'text-to-video' | 'image-to-video' | 'subject-reference'
  duration: number
  resolution: string
  status: 'generating' | 'completed' | 'failed'
  createdAt: Date
  videoUrl?: string
  thumbnailUrl?: string
  settings: VideoSettings
}

export interface VideoSettings {
  model: string
  resolution: string
  duration: number
  quantity: number
  fps: number
  aspectRatio: string
  enableOptimization: boolean
}

export interface TabType {
  id: string
  label: string
  value: 'image-to-video' | 'text-to-video' | 'subject-reference'
  icon: string
}

export interface GenerationState {
  isGenerating: boolean
  progress: number
  currentProject?: VideoProject
  error?: string
}

export interface AppState {
  projects: VideoProject[]
  currentTab: string
  generationState: GenerationState
  settings: VideoSettings
}