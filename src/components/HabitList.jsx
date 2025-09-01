import React from 'react'
import { Plus, Droplets, Timer, Zap, Coffee } from 'lucide-react'
import HabitCard from './HabitCard'
import { useHabits } from '../contexts/HabitContext'

const habitIcons = {
  water: Droplets,
  exercise: Zap,
  break: Timer,
  coffee: Coffee
}

function HabitList({ onAddHabit }) {
  const { habits } = useHabits()

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text-primary">My Habits</h3>
        <button
          onClick={onAddHabit}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Habit</span>
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-text-primary mb-2">No habits yet</h4>
          <p className="text-text-secondary mb-6">
            Start building healthy habits with smart reminders
          </p>
          <button
            onClick={onAddHabit}
            className="btn btn-primary"
          >
            Create Your First Habit
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {habits.map((habit) => (
            <HabitCard 
              key={habit.id} 
              habit={habit}
              icon={habitIcons[habit.category] || Target}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default HabitList