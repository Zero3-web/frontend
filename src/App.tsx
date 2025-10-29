import { AppProvider } from './context/AppContext.tsx'
import { NotificationProvider } from './context/NotificationContext.tsx'
import MainLayout from './components/layout/MainLayout.tsx'

function App() {
  return (
    <NotificationProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </NotificationProvider>
  )
}

export default App