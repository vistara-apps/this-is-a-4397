import React, { useEffect, useState } from 'react'
import { Bell, X, CheckCircle, Clock, ChevronUp, ChevronDown, Snooze } from 'lucide-react'
import { useNotifications } from '../contexts/NotificationContext'
import { useHabits } from '../contexts/HabitContext'
import clsx from 'clsx'

function NotificationSystem() {
  const { notifications, markNotificationRead, clearNotifications } = useNotifications()
  const { completeHabit, getHabitStats } = useHabits()
  const [expanded, setExpanded] = useState(false)
  const [animateOut, setAnimateOut] = useState({})

  const handleCompleteFromNotification = (habitId, notificationId) => {
    // Set animation out
    setAnimateOut(prev => ({ ...prev, [notificationId]: true }))
    
    // Wait for animation to complete before marking as done
    setTimeout(() => {
      completeHabit(habitId)
      markNotificationRead(notificationId)
    }, 300)
  }
  
  const handleDismiss = (notificationId) => {
    // Set animation out
    setAnimateOut(prev => ({ ...prev, [notificationId]: true }))
    
    // Wait for animation to complete before dismissing
    setTimeout(() => {
      markNotificationRead(notificationId)
    }, 300)
  }
  
  const handleClearAll = () => {
    // Set animation out for all notifications
    const allAnimateOut = notifications.reduce((acc, notification) => {
      acc[notification.id] = true
      return acc
    }, {})
    
    setAnimateOut(allAnimateOut)
    
    // Wait for animation to complete before clearing
    setTimeout(() => {
      clearNotifications()
    }, 300)
  }
  
  // Get visible notifications based on expanded state
  const visibleNotifications = expanded 
    ? notifications 
    : notifications.slice(0, 3)

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm">
      {/* Notification header */}
      <div className="bg-white border border-gray-200 rounded-t-lg shadow-lg p-3 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-2">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-medium text-text-primary">Notifications</h3>
            <p className="text-xs text-text-secondary">
              {notifications.length} {notifications.length === 1 ? 'reminder' : 'reminders'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClearAll}
            className="text-sm text-primary font-medium hover:text-primary-dark"
          >
            Clear all
          </button>
          
          {notifications.length > 3 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1 rounded-full hover:bg-gray-100"
              aria-label={expanded ? "Show less" : "Show more"}
            >
              {expanded ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
          )}
        </div>
      </div>
      
      {/* Notification list */}
      <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto pr-1">
        {visibleNotifications.map((notification) => (
          <div
            key={notification.id}
            className={clsx(
              "bg-white border border-gray-200 rounded-lg shadow-lg p-4 transform transition-all duration-300",
              animateOut[notification.id] 
                ? "opacity-0 translate-x-4" 
                : "opacity-100 translate-x-0",
              notification.read ? "opacity-75" : "opacity-100"
            )}
          >
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium text-text-primary text-sm">
                    {notification.title}
                  </h4>
                  <span className="text-xs text-gray-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-text-secondary text-xs mt-1">
                  {notification.message}
                </p>
                
                <div className="flex items-center space-x-2 mt-3">
                  <button
                    onClick={() => handleCompleteFromNotification(notification.habitId, notification.id)}
                    className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-green-200 transition-colors"
                  >
                    <CheckCircle className="w-3 h-3" />
                    <span>Mark Done</span>
                  </button>
                  
                  <button
                    className="flex items-center space-x-1 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-gray-200 transition-colors"
                  >
                    <Snooze className="w-3 h-3" />
                    <span>Snooze</span>
                  </button>
                  
                  <button
                    onClick={() => handleDismiss(notification.id)}
                    className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    aria-label="Dismiss"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Show more/less button for mobile */}
      {notifications.length > 3 && (
        <div className="md:hidden bg-white border border-gray-200 rounded-b-lg shadow-lg p-3 text-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-primary text-sm font-medium hover:text-primary-dark flex items-center justify-center w-full"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                Show {notifications.length - 3} more
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default NotificationSystem
