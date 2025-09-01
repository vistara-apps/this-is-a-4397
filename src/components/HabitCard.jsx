import React from 'react'
import { CheckCircle, Circle, Settings, Flame } from 'lucide-react'
import clsx from 'clsx'
import { useHabits } from '../contexts/HabitContext'

function HabitCard({ habit, icon: Icon }) {
  const { completeHabit, getHabitStats } = useHabits()
  const stats = getHabitStats(habit.id)

  const handleComplete = () => {
    if (!stats?.completedToday) {
      completeHabit(habit.id)
    }
  }

  return (
    <div className={clsx(
      'p-4 rounded-lg border-2 transition-all duration-200',
      stats?.completedToday 
        ? 'border-green-200 bg-green-50' 
        : 'border-gray-200 bg-white hover:border-primary'
    )}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          {/* Icon */}
          <div className={clsx(
            'w-10 h-10 rounded-lg flex items-center justify-center',
            stats?.completedToday ? 'bg-green-100' : 'bg-gray-100'
          )}>
            <Icon className={clsx(
              'w-6 h-6',
              stats?.completedToday ? 'text-green-600' : 'text-gray-600'
            )} />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h4 className="font-medium text-text-primary">{habit.name}</h4>
            <p className="text-sm text-text-secondary">{habit.description}</p>
            
            {/* Streak info */}
            {stats?.streak > 0 && (
              <div className="flex items-center space-x-1 mt-1">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-orange-600 font-medium">
                  {stats.streak} day streak
                </span>
              </div>
            )}
          </div>

          {/* Completion Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleComplete}
              disabled={stats?.completedToday}
              className={clsx(
                'p-2 rounded-full transition-colors',
                stats?.completedToday
                  ? 'text-green-600 cursor-default'
                  : 'text-gray-400 hover:text-green-600 hover:bg-green-50'
              )}
            >
              {stats?.completedToday ? (
                <CheckCircle className="w-8 h-8" />
              ) : (
                <Circle className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-3 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4 text-text-secondary">
          <span>Total: {stats?.totalCompletions || 0}</span>
          <span>This week: {stats?.weeklyCompletions || 0}/7</span>
        </div>
        
        {habit.reminderSettings?.enabled && (
          <div className="text-xs text-primary">
            Reminders on
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-green-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${stats?.weeklyRate || 0}%` }}
        />
      </div>
    </div>
  )
}

export default HabitCard