import React, { useEffect } from 'react'
import { Bell, X, CheckCircle } from 'lucide-react'
import { useNotifications } from '../contexts/NotificationContext'
import { useHabits } from '../contexts/HabitContext'

function NotificationSystem() {
  const { notifications, markNotificationRead, clearNotifications } = useNotifications()
  const { completeHabit } = useHabits()

  const handleCompleteFromNotification = (habitId, notificationId) => {
    completeHabit(habitId)
    markNotificationRead(notificationId)
  }

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm">
      {notifications.slice(0, 3).map((notification) => (
        <div
          key={notification.id}
          className={`bg-white border border-gray-200 rounded-lg shadow-lg p-4 transform transition-all duration-300 ${
            notification.read ? 'opacity-75' : 'opacity-100'
          }`}
        >
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            
            <div className="flex-1">
              <h4 className="font-medium text-text-primary text-sm">
                {notification.title}
              </h4>
              <p className="text-text-secondary text-xs mt-1">
                {notification.message}
              </p>
              
              <div className="flex items-center space-x-2 mt-3">
                <button
                  onClick={() => handleCompleteFromNotification(notification.habitId, notification.id)}
                  className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-medium hover:bg-green-200 transition-colors"
                >
                  <CheckCircle className="w-3 h-3" />
                  <span>Mark Done</span>
                </button>
                
                <button
                  onClick={() => markNotificationRead(notification.id)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {notifications.length > 3 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-center">
          <p className="text-sm text-text-secondary">
            +{notifications.length - 3} more notifications
          </p>
          <button
            onClick={clearNotifications}
            className="text-primary text-sm font-medium hover:text-blue-700 mt-1"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}

export default NotificationSystem