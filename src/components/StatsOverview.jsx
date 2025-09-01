import React from 'react'
import { Target, Flame, Calendar, TrendingUp, Award, CheckCircle } from 'lucide-react'
import { useHabits } from '../contexts/HabitContext'
import clsx from 'clsx'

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

  // Calculate completion rate for today
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
  
  // Calculate streak progress - if user has habits with streaks
  const hasStreaks = habits.some(h => (h.streak || 0) > 0)
  
  // Get habits that need attention today (not completed yet)
  const habitsNeedingAttention = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    return !stats?.completedToday
  }).length

  const stats = [
    {
      name: 'Today\'s Progress',
      value: `${completedToday}/${totalHabits}`,
      secondaryText: habitsNeedingAttention > 0 ? `${habitsNeedingAttention} habits need attention` : 'All done for today!',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      progressValue: completionRate,
      progressColor: 'bg-green-500',
      actionText: habitsNeedingAttention > 0 ? 'Complete Now' : null,
      actionLink: '#habits'
    },
    {
      name: 'Current Streak',
      value: `${longestStreak} days`,
      secondaryText: longestStreak > 0 ? 'Keep it going!' : 'Start your streak today',
      icon: Flame,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      highlight: longestStreak >= 7,
      badge: longestStreak >= 7 ? '🔥 On Fire!' : null
    },
    {
      name: 'Weekly Activity',
      value: `${weeklyCompletions} completions`,
      secondaryText: weeklyCompletions > 10 ? 'Great work this week!' : 'Build momentum',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      progressValue: Math.min(100, (weeklyCompletions / (totalHabits * 7)) * 100),
      progressColor: 'bg-blue-500'
    },
    {
      name: 'Achievement',
      value: hasStreaks ? 'Streak Builder' : 'Getting Started',
      secondaryText: hasStreaks ? 'You\'re building consistency' : 'Complete habits to earn achievements',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      highlight: hasStreaks
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div 
          key={stat.name} 
          className={clsx(
            "card transition-all duration-200 hover:shadow-md",
            stat.highlight && "border-l-4 border-l-primary"
          )}
        >
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                {stat.badge && (
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                    {stat.badge}
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              {stat.secondaryText && (
                <p className="text-xs text-text-secondary mt-1">{stat.secondaryText}</p>
              )}
            </div>
          </div>
          
          {/* Progress bar */}
          {stat.progressValue !== undefined && (
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div 
                  className={`${stat.progressColor} h-1.5 rounded-full transition-all duration-500 ease-in-out`}
                  style={{ width: `${stat.progressValue}%` }}
                />
              </div>
            </div>
          )}
          
          {/* Action button */}
          {stat.actionText && (
            <div className="mt-3">
              <a 
                href={stat.actionLink} 
                className="text-sm text-primary font-medium hover:text-primary-dark flex items-center"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                {stat.actionText}
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default StatsOverview
