import React, { createContext, useContext, useReducer, useEffect } from 'react'

const HabitContext = createContext()

const initialState = {
  habits: [],
  habitLogs: [],
  loading: false,
  error: null
}

function habitReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    
    case 'SET_HABITS':
      return { ...state, habits: action.payload, loading: false }
    
    case 'ADD_HABIT':
      return { 
        ...state, 
        habits: [...state.habits, action.payload],
        loading: false 
      }
    
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id ? action.payload : habit
        )
      }
    
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload)
      }
    
    case 'SET_HABIT_LOGS':
      return { ...state, habitLogs: action.payload }
    
    case 'ADD_HABIT_LOG':
      return {
        ...state,
        habitLogs: [...state.habitLogs, action.payload]
      }
    
    default:
      return state
  }
}

export function HabitProvider({ children }) {
  const [state, dispatch] = useReducer(habitReducer, initialState)

  // Load habits from localStorage on mount
  useEffect(() => {
    const savedHabits = localStorage.getItem('habitflow-habits')
    const savedLogs = localStorage.getItem('habitflow-logs')
    
    if (savedHabits) {
      dispatch({ type: 'SET_HABITS', payload: JSON.parse(savedHabits) })
    }
    
    if (savedLogs) {
      dispatch({ type: 'SET_HABIT_LOGS', payload: JSON.parse(savedLogs) })
    }
  }, [])

  // Save to localStorage whenever habits or logs change
  useEffect(() => {
    localStorage.setItem('habitflow-habits', JSON.stringify(state.habits))
  }, [state.habits])

  useEffect(() => {
    localStorage.setItem('habitflow-logs', JSON.stringify(state.habitLogs))
  }, [state.habitLogs])

  const addHabit = (habitData) => {
    const newHabit = {
      id: crypto.randomUUID(),
      ...habitData,
      createdAt: new Date().toISOString(),
      streak: 0,
      totalCompletions: 0
    }
    
    dispatch({ type: 'ADD_HABIT', payload: newHabit })
  }

  const updateHabit = (habitId, updates) => {
    const habit = state.habits.find(h => h.id === habitId)
    if (habit) {
      dispatch({ type: 'UPDATE_HABIT', payload: { ...habit, ...updates } })
    }
  }

  const deleteHabit = (habitId) => {
    dispatch({ type: 'DELETE_HABIT', payload: habitId })
  }

  const completeHabit = (habitId, notes = '') => {
    const log = {
      id: crypto.randomUUID(),
      habitId,
      completedAt: new Date().toISOString(),
      notes
    }

    const habit = state.habits.find(h => h.id === habitId)
    if (habit) {
      // Check if already completed today
      const today = new Date().toDateString()
      const todayLogs = state.habitLogs.filter(
        log => log.habitId === habitId && 
        new Date(log.completedAt).toDateString() === today
      )

      if (todayLogs.length === 0) {
        // Update streak and total completions
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayString = yesterday.toDateString()
        
        const yesterdayCompleted = state.habitLogs.some(
          log => log.habitId === habitId && 
          new Date(log.completedAt).toDateString() === yesterdayString
        )

        const newStreak = yesterdayCompleted ? habit.streak + 1 : 1
        
        updateHabit(habitId, {
          streak: newStreak,
          totalCompletions: habit.totalCompletions + 1,
          lastCompleted: new Date().toISOString()
        })
      }
    }

    dispatch({ type: 'ADD_HABIT_LOG', payload: log })
  }

  const getHabitStats = (habitId) => {
    const logs = state.habitLogs.filter(log => log.habitId === habitId)
    const habit = state.habits.find(h => h.id === habitId)
    
    if (!habit) return null

    const today = new Date().toDateString()
    const completedToday = logs.some(
      log => new Date(log.completedAt).toDateString() === today
    )

    // Calculate weekly completion rate
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const weeklyLogs = logs.filter(
      log => new Date(log.completedAt) >= weekAgo
    )

    return {
      completedToday,
      streak: habit.streak || 0,
      totalCompletions: habit.totalCompletions || 0,
      weeklyCompletions: weeklyLogs.length,
      weeklyRate: Math.round((weeklyLogs.length / 7) * 100)
    }
  }

  const value = {
    ...state,
    addHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    getHabitStats
  }

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  )
}

export function useHabits() {
  const context = useContext(HabitContext)
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider')
  }
  return context
}