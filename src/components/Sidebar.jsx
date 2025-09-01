import React from 'react'
import { 
  Home, 
  Target, 
  BarChart3, 
  Settings, 
  Crown,
  X,
  Droplets,
  Activity
} from 'lucide-react'
import clsx from 'clsx'

const navigation = [
  { name: 'Dashboard', icon: Home, id: 'dashboard' },
  { name: 'My Habits', icon: Target, id: 'habits' },
  { name: 'Analytics', icon: BarChart3, id: 'analytics' },
  { name: 'Settings', icon: Settings, id: 'settings' },
]

function Sidebar({ isOpen, onClose, currentView, onViewChange }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <div className={clsx(
        'fixed top-0 left-0 h-full w-64 bg-surface border-r border-gray-200 z-50 transform transition-transform duration-200 ease-in-out lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">HabitFlow</h2>
              <p className="text-xs text-text-secondary">Wellness Tracker</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md text-gray-500 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                onViewChange(item.id)
                onClose()
              }}
              className={clsx(
                'w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors',
                currentView === item.id
                  ? 'bg-primary text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Pro Upgrade */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg p-4 text-white">
            <div className="flex items-center space-x-2 mb-2">
              <Crown className="w-5 h-5" />
              <span className="font-semibold">Upgrade to Pro</span>
            </div>
            <p className="text-sm opacity-90 mb-3">
              Unlock advanced customization and analytics
            </p>
            <button className="w-full bg-white text-purple-600 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar