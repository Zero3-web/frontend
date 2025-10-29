import { createContext, useContext, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { AppState, VideoProject, VideoSettings, GenerationState } from '../types'

interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

type AppAction =
  | { type: 'SET_CURRENT_TAB'; payload: string }
  | { type: 'ADD_PROJECT'; payload: VideoProject }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; updates: Partial<VideoProject> } }
  | { type: 'SET_GENERATION_STATE'; payload: Partial<GenerationState> }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<VideoSettings> }

const initialState: AppState = {
  projects: [],
  currentTab: 'text-to-video',
  generationState: {
    isGenerating: false,
    progress: 0,
  },
  settings: {
    model: 'Hailuo 02',
    resolution: '768p',
    duration: 6,
    quantity: 1,
    fps: 24,
    aspectRatio: '16:9',
    enableOptimization: true,
  },
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CURRENT_TAB':
      return { ...state, currentTab: action.payload }
    
    case 'ADD_PROJECT':
      return { ...state, projects: [action.payload, ...state.projects] }
    
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.id
            ? { ...project, ...action.payload.updates }
            : project
        ),
      }
    
    case 'SET_GENERATION_STATE':
      return {
        ...state,
        generationState: { ...state.generationState, ...action.payload },
      }
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      }
    
    default:
      return state
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}