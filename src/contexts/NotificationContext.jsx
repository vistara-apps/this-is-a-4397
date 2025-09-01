import React, { createContext, useContext, useEffect, useState } from 'react'
import { useHabits } from './HabitContext'

const NotificationContext = createContext()

export function NotificationProvider({ children }) {
  const { habits } = useHabits()
  const [notifications, setNotifications] = useState([])
  const [timers, setTimers] = useState(new Map())

  // Schedule notifications for habits
  useEffect(() => {
    // Clear existing timers
    timers.forEach(timer => clearTimeout(timer))
    const newTimers = new Map()

    habits.forEach(habit => {
      if (habit.reminderSettings?.enabled) {
        scheduleHabitReminders(habit, newTimers)
      }
    })

    setTimers(newTimers)

    return () => {
      newTimers.forEach(timer => clearTimeout(timer))
    }
  }, [habits])

  const scheduleHabitReminders = (habit, timerMap) => {
    const { reminderSettings } = habit
    
    if (reminderSettings.type === 'interval') {
      const intervalMs = reminderSettings.intervalHours * 60 * 60 * 1000
      const now = new Date()
      const startTime = new Date()
      startTime.setHours(reminderSettings.startTime || 9, 0, 0, 0)
      const endTime = new Date()
      endTime.setHours(reminderSettings.endTime || 21, 0, 0, 0)

      // Schedule next reminder
      const scheduleNext = () => {
        const nextReminder = new Date(now.getTime() + intervalMs)
        
        if (nextReminder >= startTime && nextReminder <= endTime) {
          const timeUntilNext = nextReminder.getTime() - now.getTime()
          
          const timer = setTimeout(() => {
            sendNotification(habit)
            scheduleNext() // Schedule the next one
          }, timeUntilNext)
          
          timerMap.set(`${habit.id}-${Date.now()}`, timer)
        }
      }

      // Start scheduling if we're within active hours
      if (now >= startTime && now <= endTime) {
        scheduleNext()
      }
    } else if (reminderSettings.type === 'specific') {
      reminderSettings.times?.forEach((time, index) => {
        const [hours, minutes] = time.split(':').map(Number)
        const reminderTime = new Date()
        reminderTime.setHours(hours, minutes, 0, 0)
        
        // If time has passed today, schedule for tomorrow
        if (reminderTime <= new Date()) {
          reminderTime.setDate(reminderTime.getDate() + 1)
        }
        
        const timeUntilReminder = reminderTime.getTime() - new Date().getTime()
        
        const timer = setTimeout(() => {
          sendNotification(habit)
        }, timeUntilReminder)
        
        timerMap.set(`${habit.id}-${index}`, timer)
      })
    }
  }

  const sendNotification = (habit) => {
    // Browser notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Time for: ${habit.name}`, {
        body: habit.description || 'Don\'t forget your healthy habit!',
        icon: '/favicon.ico',
        tag: habit.id
      })
    }

    // In-app notification
    const notification = {
      id: crypto.randomUUID(),
      habitId: habit.id,
      title: `Time for: ${habit.name}`,
      message: habit.description || 'Don\'t forget your healthy habit!',
      timestamp: new Date().toISOString(),
      read: false
    }

    setNotifications(prev => [notification, ...prev.slice(0, 4)]) // Keep last 5
  }

  const markNotificationRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    )
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  const value = {
    notifications,
    markNotificationRead,
    clearNotifications,
    sendNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}