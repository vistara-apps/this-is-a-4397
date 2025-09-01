import React, { useState } from 'react'
import { CheckCircle, Circle, Settings, Flame, Bell, Clock, MoreVertical, Edit, Trash2, AlertCircle, Calendar } from 'lucide-react'
import clsx from 'clsx'
import { useHabits } from '../contexts/HabitContext'

function HabitCard({ habit, icon: Icon }) {
  const { completeHabit, getHabitStats } = useHabits()
  const stats = getHabitStats(habit.id)
  const [showMenu, setShowMenu] = useState(false)
  
  // Check if habit is due soon (for demo purposes, consider a habit due if it has reminders enabled)
  const isDueSoon = !stats?.completedToday && habit.reminderSettings?.enabled
  
  // Calculate days since last completion if not completed today
  const daysSinceLastCompletion = !stats?.completedToday && habit.lastCompleted ? 
    Math.floor((new Date() - new Date(habit.lastCompleted)) / (1000 * 60 * 60 * 24)) : 0
  
  // Determine if habit needs attention (not completed today and has been more than 1 day)
  const needsAttention = !stats?.completedToday && daysSinceLastCompletion > 1

  const handleComplete = () => {
    if (!stats?.completedToday) {
      completeHabit(habit.id)
    }
  }
  
  const toggleMenu = (e) => {
    e.stopPropagation()
    setShowMenu(!showMenu)
  }

  return (
    <div 
      className={clsx(
        'p-4 rounded-lg border-l-4 shadow-sm transition-all duration-200',
        stats?.completedToday 
          ? 'border-l-green-500 border-t border-r border-b border-green-200 bg-green-50' 
          : needsAttention
            ? 'border-l-orange-500 border-t border-r border-b border-orange-200 bg-white hover:shadow-md'
            : isDueSoon
              ? 'border-l-blue-500 border-t border-r border-b border-blue-200 bg-white hover:shadow-md'
              : 'border-l-gray-300 border-t border-r border-b border-gray-200 bg-white hover:shadow-md hover:border-l-primary'
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          {/* Icon with status indicator */}
          <div className="relative">
            <div className={clsx(
              'w-10 h-10 rounded-lg flex items-center justify-center',
              stats?.completedToday ? 'bg-green-100' : 
              needsAttention ? 'bg-orange-100' :
              isDueSoon ? 'bg-blue-100' : 'bg-gray-100'
            )}>
              <Icon className={clsx(
                'w-6 h-6',
                stats?.completedToday ? 'text-green-600' : 
                needsAttention ? 'text-orange-600' :
                isDueSoon ? 'text-blue-600' : 'text-gray-600'
              )} />
            </div>
            
            {/* Status indicator */}
            {(isDueSoon || needsAttention) && !stats?.completedToday && (
              <div className={clsx(
                'absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white',
                needsAttention ? 'bg-orange-500' : 'bg-blue-500'
              )}></div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <h4 className="font-medium text-text-primary truncate">{habit.name}</h4>
              
              {/* Due indicator */}
              {isDueSoon && !stats?.completedToday && (
                <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                  Due soon
                </span>
              )}
              
              {/* Needs attention indicator */}
              {needsAttention && (
                <span className="ml-2 text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full flex items-center">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Overdue
                </span>
              )}
            </div>
            
            <p className="text-sm text-text-secondary truncate">{habit.description}</p>
            
            {/* Streak info with improved visibility */}
            {stats?.streak > 0 && (
              <div className="flex items-center space-x-1 mt-1">
                <Flame className={clsx(
                  "w-4 h-4",
                  stats.streak >= 7 ? "text-orange-500" : "text-orange-400"
                )} />
                <span className={clsx(
                  "text-sm font-medium",
                  stats.streak >= 7 ? "text-orange-600" : "text-orange-500"
                )}>
                  {stats.streak} day streak
                </span>
              </div>
            )}
            
            {/* Reminder info */}
            {habit.reminderSettings?.enabled && (
              <div className="flex items-center space-x-1 mt-1 text-xs text-primary">
                <Bell className="w-3 h-3" />
                <span>
                  {habit.reminderSettings.type === 'interval' 
                    ? `Every ${habit.reminderSettings.intervalHours}h` 
                    : `${habit.reminderSettings.times?.length || 0} reminders set`}
                </span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-1">
            {/* Completion Button */}
            <button
              onClick={handleComplete}
              disabled={stats?.completedToday}
              className={clsx(
                'p-2 rounded-full transition-colors',
                stats?.completedToday
                  ? 'text-green-600 cursor-default'
                  : needsAttention
                    ? 'text-orange-500 hover:text-green-600 hover:bg-green-50'
                    : isDueSoon
                      ? 'text-blue-500 hover:text-green-600 hover:bg-green-50'
                      : 'text-gray-400 hover:text-green-600 hover:bg-green-50'
              )}
              aria-label={stats?.completedToday ? "Completed" : "Mark as complete"}
              title={stats?.completedToday ? "Completed" : "Mark as complete"}
            >
              {stats?.completedToday ? (
                <CheckCircle className="w-8 h-8" />
              ) : (
                <Circle className="w-8 h-8" />
              )}
            </button>
            
            {/* Menu button */}
            <div className="relative">
              <button
                onClick={toggleMenu}
                className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                aria-label="More options"
                title="More options"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
              
              {/* Dropdown menu */}
              {showMenu && (
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                  <div className="py-1">
                    <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit habit
                    </button>
                    <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Bell className="w-4 h-4 mr-2" />
                      Manage reminders
                    </button>
                    <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete habit
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-3 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4 text-text-secondary">
          <div className="flex items-center">
            <CheckCircle className="w-3 h-3 mr-1 text-gray-400" />
            <span>Total: {stats?.totalCompletions || 0}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-3 h-3 mr-1 text-gray-400" />
            <span>This week: {stats?.weeklyCompletions || 0}/7</span>
          </div>
        </div>
        
        {/* Last completed indicator */}
        {habit.lastCompleted && (
          <div className="text-xs text-text-secondary flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {daysSinceLastCompletion === 0 
              ? 'Today' 
              : daysSinceLastCompletion === 1 
                ? 'Yesterday' 
                : `${daysSinceLastCompletion} days ago`}
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
        <div 
          className={clsx(
            "h-2 rounded-full transition-all duration-300",
            stats?.completedToday ? "bg-green-500" :
            needsAttention ? "bg-orange-500" :
            isDueSoon ? "bg-blue-500" : "bg-primary"
          )}
          style={{ width: `${stats?.weeklyRate || 0}%` }}
        />
      </div>
    </div>
  )
}

export default HabitCard
