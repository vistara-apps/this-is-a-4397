import React, { useState, useEffect } from 'react'
import { HabitProvider } from './contexts/HabitContext'
import { NotificationProvider } from './contexts/NotificationContext'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import HabitModal from './components/HabitModal'
import NotificationSystem from './components/NotificationSystem'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard')
  const [modalOpen, setModalOpen] = useState(false)

  // Request notification permission on app load
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <HabitProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-bg">
          <div className="flex">
            {/* Sidebar */}
            <Sidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)}
              currentView={currentView}
              onViewChange={setCurrentView}
            />

            {/* Main Content */}
            <div className="flex-1 lg:ml-64">
              <main className="min-h-screen">
                <Dashboard 
                  onMenuClick={() => setSidebarOpen(true)}
                  onAddHabit={() => setModalOpen(true)}
                  currentView={currentView}
                />
              </main>
            </div>

            {/* Habit Creation Modal */}
            {modalOpen && (
              <HabitModal onClose={() => setModalOpen(false)} />
            )}

            {/* Notification System */}
            <NotificationSystem />
          </div>
        </div>
      </NotificationProvider>
    </HabitProvider>
  )
}

export default App