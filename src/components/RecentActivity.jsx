import React from 'react'
import { CheckCircle, Clock } from 'lucide-react'
import { useHabits } from '../contexts/HabitContext'

function RecentActivity() {
  const { habitLogs, habits } = useHabits()

  // Get recent activity (last 10 logs)
  const recentLogs = React.useMemo(() => {
    return habitLogs
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
      .slice(0, 10)
      .map(log => {
        const habit = habits.find(h => h.id === log.habitId)
        return {
          ...log,
          habitName: habit?.name || 'Unknown Habit'
        }
      })
  }, [habitLogs, habits])

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text-primary">Recent Activity</h3>
        <Clock className="w-5 h-5 text-text-secondary" />
      </div>

      {recentLogs.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-text-secondary">No activity yet</p>
          <p className="text-sm text-text-secondary">Complete some habits to see your progress</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentLogs.map((log) => (
            <div key={log.id} className="flex items-center space-x-3 py-3 border-b border-gray-100 last:border-b-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              
              <div className="flex-1">
                <p className="font-medium text-text-primary">{log.habitName}</p>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <span>{formatDate(log.completedAt)}</span>
                  <span>•</span>
                  <span>{formatTime(log.completedAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecentActivity