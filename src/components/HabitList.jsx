import React from 'react'
import { Plus, Droplets, Timer, Zap, Coffee, Target, Heart, Book, Moon, Sun, Utensils, Dumbbell } from 'lucide-react'
import HabitCard from './HabitCard'
import { useHabits } from '../contexts/HabitContext'

const habitIcons = {
  water: Droplets,
  exercise: Zap,
  break: Timer,
  coffee: Coffee,
  health: Heart,
  reading: Book,
  sleep: Moon,
  morning: Sun,
  nutrition: Utensils,
  workout: Dumbbell
}

// Helper function to get icon for a habit
function getIconForHabit(habit) {
  return habitIcons[habit.category] || Target
}

// Individual habit card component
function HabitItem({ habit, icon }) {
  return (
    <HabitCard 
      habit={habit}
      icon={icon || getIconForHabit(habit)}
    />
  )
}

function HabitList({ onAddHabit, customHabits }) {
  const { habits } = useHabits()
  
  // Use customHabits if provided, otherwise use all habits
  const habitsToDisplay = customHabits || habits

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text-primary">
          {customHabits ? 
            `Habits (${habitsToDisplay.length})` : 
            'My Habits'
          }
        </h3>
        
        {!customHabits && (
          <button
            onClick={onAddHabit}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Habit</span>
          </button>
        )}
      </div>

      {habitsToDisplay.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-text-primary mb-2">
            {customHabits ? 'No matching habits' : 'No habits yet'}
          </h4>
          <p className="text-text-secondary mb-6">
            {customHabits ? 
              'Try changing your filters to see more habits' : 
              'Start building healthy habits with smart reminders'
            }
          </p>
          {!customHabits && (
            <button
              onClick={onAddHabit}
              className="btn btn-primary"
            >
              Create Your First Habit
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {habitsToDisplay.map((habit) => (
            <HabitItem 
              key={habit.id} 
              habit={habit}
              icon={getIconForHabit(habit)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// Attach sub-components and helpers
HabitList.Item = HabitItem
HabitList.getIconForHabit = getIconForHabit

export default HabitList
