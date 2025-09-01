import React from 'react'
import { Menu, Bell, User, Search, ChevronDown, Sparkles, Award } from 'lucide-react'
import { useNotifications } from '../contexts/NotificationContext'
import { useHabits } from '../contexts/HabitContext'
import clsx from 'clsx'

function Header({ onMenuClick }) {
  const { notifications } = useNotifications()
  const { habits, habitLogs } = useHabits()
  const unreadCount = notifications.filter(n => !n.read).length
  
  // Calculate stats for motivational message
  const completedToday = habits.filter(habit => {
    const today = new Date().toDateString()
    return habitLogs.some(
      log => log.habitId === habit.id && 
      new Date(log.completedAt).toDateString() === today
    )
  }).length
  
  const totalHabits = habits.length
  const remainingHabits = totalHabits - completedToday
  
  // Get motivational message based on progress
  const getMotivationalMessage = () => {
    if (totalHabits === 0) return "Start building healthy habits today!"
    if (completedToday === 0) return "Time to kickstart your day with healthy habits!"
    if (completedToday === totalHabits) return "Amazing! You've completed all your habits today!"
    
    const completionRate = (completedToday / totalHabits) * 100
    
    if (completionRate >= 75) return "Almost there! Just a few more habits to go!"
    if (completionRate >= 50) return "Great progress today! Keep the momentum going!"
    if (completionRate >= 25) return "You're making progress! Keep it up!"
    
    return "You've made a start! Keep going with your habits!"
  }
  
  // Get streak info
  const longestStreak = Math.max(...habits.map(h => h.streak || 0), 0)
  const hasActiveStreak = longestStreak > 0

  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="hidden lg:block">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-text-primary">
                  Good {getTimeOfDay()}{totalHabits > 0 ? ',' : '!'}
                </h1>
                
                {totalHabits > 0 && (
                  <div className="ml-2 flex items-center">
                    {hasActiveStreak && (
                      <div className="flex items-center bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium mr-2">
                        <Award className="w-3 h-3 mr-1" />
                        {longestStreak} day streak
                      </div>
                    )}
                    
                    <div className={clsx(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      completedToday === totalHabits 
                        ? "bg-green-100 text-green-700" 
                        : remainingHabits <= 2 
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                    )}>
                      {completedToday}/{totalHabits} habits completed
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex items-center">
                <p className="text-text-secondary">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                
                <p className="ml-2 text-primary font-medium">
                  {getMotivationalMessage()}
                </p>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="hidden md:flex items-center relative">
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 bg-gray-50"
                  placeholder="Search habits..."
                />
              </div>
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <button 
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100 relative"
                aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
              >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center ring-2 ring-white">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center">
                  <p className="text-sm font-medium text-text-primary">Welcome back!</p>
                  <ChevronDown className="w-4 h-4 ml-1 text-gray-400" />
                </div>
                <div className="flex items-center text-xs text-text-secondary">
                  <Sparkles className="w-3 h-3 mr-1 text-primary" />
                  <span>Free Plan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function getTimeOfDay() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Morning'
  if (hour < 17) return 'Afternoon'
  return 'Evening'
}

export default Header
