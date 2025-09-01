import React from 'react'
import { Target, Flame, Calendar, TrendingUp } from 'lucide-react'
import { useHabits } from '../contexts/HabitContext'

function StatsOverview() {
  const { habits, habitLogs, getHabitStats } = useHabits()

  // Calculate overall stats
  const totalHabits = habits.length
  const completedToday = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    return stats?.completedToday
  }).length

  const longestStreak = Math.max(...habits.map(h => h.streak || 0), 0)
  
  const weeklyCompletions = habitLogs.filter(log => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return new Date(log.completedAt) >= weekAgo
  }).length

  const stats = [
    {
      name: 'Habits Completed Today',
      value: `${completedToday}/${totalHabits}`,
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      name: 'Longest Streak',
      value: `${longestStreak} days`,
      icon: Flame,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      name: 'This Week',
      value: `${weeklyCompletions} completions`,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Progress Rate',
      value: totalHabits > 0 ? `${Math.round((completedToday / totalHabits) * 100)}%` : '0%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.name} className="card">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsOverview