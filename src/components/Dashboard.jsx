import React from 'react'
import { Menu, Plus, Bell } from 'lucide-react'
import Header from './Header'
import StatsOverview from './StatsOverview'
import HabitList from './HabitList'
import ProgressChart from './ProgressChart'
import RecentActivity from './RecentActivity'
import { useHabits } from '../contexts/HabitContext'

function Dashboard({ onMenuClick, onAddHabit, currentView }) {
  const { habits } = useHabits()

  const renderView = () => {
    switch (currentView) {
      case 'habits':
        return <HabitList onAddHabit={onAddHabit} />
      case 'analytics':
        return (
          <div className="space-y-6">
            <ProgressChart />
            <RecentActivity />
          </div>
        )
      default:
        return (
          <div className="space-y-6">
            <StatsOverview />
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