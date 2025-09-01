import React, { useState } from 'react'
import { Menu, Plus, Bell, Filter, ArrowUp, ArrowDown, Clock, AlertCircle, CheckCircle } from 'lucide-react'
import Header from './Header'
import StatsOverview from './StatsOverview'
import HabitList from './HabitList'
import ProgressChart from './ProgressChart'
import RecentActivity from './RecentActivity'
import { useHabits } from '../contexts/HabitContext'
import clsx from 'clsx'

function Dashboard({ onMenuClick, onAddHabit, currentView }) {
  const { habits, habitLogs, getHabitStats } = useHabits()
  const [filterOption, setFilterOption] = useState('all')
  const [sortOption, setSortOption] = useState('priority')
  
  // Get habits that need attention (not completed today)
  const habitsNeedingAttention = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    return !stats?.completedToday
  })
  
  // Get habits that are overdue (not completed for more than a day)
  const overdueHabits = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    if (stats?.completedToday) return false
    
    if (habit.lastCompleted) {
      const daysSinceLastCompletion = Math.floor(
        (new Date() - new Date(habit.lastCompleted)) / (1000 * 60 * 60 * 24)
      )
      return daysSinceLastCompletion > 1
    }
    
    return false
  })
  
  // Get habits due soon (with reminders enabled)
  const habitsDueSoon = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    return !stats?.completedToday && habit.reminderSettings?.enabled
  })
  
  // Get completed habits
  const completedHabits = habits.filter(habit => {
    const stats = getHabitStats(habit.id)
    return stats?.completedToday
  })
  
  // Filter habits based on selected option
  const getFilteredHabits = () => {
    switch (filterOption) {
      case 'attention':
        return habitsNeedingAttention
      case 'overdue':
        return overdueHabits
      case 'due-soon':
        return habitsDueSoon
      case 'completed':
        return completedHabits
      default:
        return habits
    }
  }
  
  // Sort habits based on selected option
  const getSortedHabits = () => {
    const filteredHabits = getFilteredHabits()
    
    switch (sortOption) {
      case 'priority':
        // Sort by priority: overdue first, then due soon, then others
        return [...filteredHabits].sort((a, b) => {
          const statsA = getHabitStats(a.id)
          const statsB = getHabitStats(b.id)
          
          // Completed habits go to the bottom
          if (statsA?.completedToday && !statsB?.completedToday) return 1
          if (!statsA?.completedToday && statsB?.completedToday) return -1
          
          // Overdue habits go to the top
          const isOverdueA = overdueHabits.some(h => h.id === a.id)
          const isOverdueB = overdueHabits.some(h => h.id === b.id)
          if (isOverdueA && !isOverdueB) return -1
          if (!isOverdueA && isOverdueB) return 1
          
          // Due soon habits come next
          const isDueSoonA = habitsDueSoon.some(h => h.id === a.id)
          const isDueSoonB = habitsDueSoon.some(h => h.id === b.id)
          if (isDueSoonA && !isDueSoonB) return -1
          if (!isDueSoonA && isDueSoonB) return 1
          
          // Sort by streak (higher streaks first)
          return (b.streak || 0) - (a.streak || 0)
        })
      case 'streak':
        // Sort by streak (highest first)
        return [...filteredHabits].sort((a, b) => (b.streak || 0) - (a.streak || 0))
      case 'alphabetical':
        // Sort alphabetically
        return [...filteredHabits].sort((a, b) => a.name.localeCompare(b.name))
      case 'recent':
        // Sort by most recently created
        return [...filteredHabits].sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        )
      default:
        return filteredHabits
    }
  }

  const renderView = () => {
    switch (currentView) {
      case 'habits':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-text-primary">My Habits</h2>
                <p className="text-text-secondary">Track and manage your daily habits</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {/* Filter dropdown */}
                <div className="relative">
                  <select
                    value={filterOption}
                    onChange={(e) => setFilterOption(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-primary focus:border-primary"
                  >
                    <option value="all">All Habits</option>
                    <option value="attention">Needs Attention ({habitsNeedingAttention.length})</option>
                    <option value="overdue">Overdue ({overdueHabits.length})</option>
                    <option value="due-soon">Due Soon ({habitsDueSoon.length})</option>
                    <option value="completed">Completed ({completedHabits.length})</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <Filter className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
                
                {/* Sort dropdown */}
                <div className="relative">
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-primary focus:border-primary"
                  >
                    <option value="priority">Priority</option>
                    <option value="streak">Streak</option>
                    <option value="alphabetical">A-Z</option>
                    <option value="recent">Recently Added</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    {sortOption === 'alphabetical' ? (
                      <ArrowDown className="h-4 w-4 text-gray-400" />
                    ) : (
                      <ArrowUp className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                </div>
                
                <button
                  onClick={onAddHabit}
                  className="btn btn-primary flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Habit</span>
                </button>
              </div>
            </div>
            
            {/* Status indicators */}
            {habits.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {overdueHabits.length > 0 && (
                  <div className="flex items-center bg-orange-100 text-orange-700 px-3 py-1.5 rounded-md text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    <span>{overdueHabits.length} overdue habits need attention</span>
                  </div>
                )}
                
                {habitsDueSoon.length > 0 && overdueHabits.length === 0 && (
                  <div className="flex items-center bg-blue-100 text-blue-700 px-3 py-1.5 rounded-md text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{habitsDueSoon.length} habits due soon</span>
                  </div>
                )}
                
                {completedHabits.length === habits.length && habits.length > 0 && (
                  <div className="flex items-center bg-green-100 text-green-700 px-3 py-1.5 rounded-md text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>All habits completed for today!</span>
                  </div>
                )}
              </div>
            )}
            
            <HabitList onAddHabit={onAddHabit} customHabits={getSortedHabits()} />
          </div>
        )
      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary">Analytics</h2>
              <p className="text-text-secondary">Track your progress and achievements</p>
            </div>
            <ProgressChart />
            <RecentActivity />
          </div>
        )
      default:
        return (
          <div className="space-y-6">
            <StatsOverview />
            
            {/* Priority habits section */}
            {habitsNeedingAttention.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-text-primary flex items-center">
                      <AlertCircle className="w-5 h-5 mr-2 text-orange-500" />
                      Habits Needing Attention
                    </h2>
                    <p className="text-text-secondary text-sm">Complete these habits to stay on track</p>
                  </div>
                  
                  <a href="#habits" className="text-primary hover:text-primary-dark text-sm font-medium">
                    View All
                  </a>
                </div>
                
                <div className={clsx(
                  "grid gap-4",
                  habitsNeedingAttention.length > 1 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                )}>
                  {habitsNeedingAttention.slice(0, 2).map(habit => (
                    <HabitList.Item 
                      key={habit.id} 
                      habit={habit} 
                      icon={HabitList.getIconForHabit(habit)}
                    />
                  ))}
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HabitList onAddHabit={onAddHabit} />
              <div className="space-y-6">
                <ProgressChart />
                <RecentActivity />
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen">
      <Header onMenuClick={onMenuClick} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </div>
    </div>
  )
}

export default Dashboard
