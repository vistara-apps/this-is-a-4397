import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useHabits } from '../contexts/HabitContext'

function ProgressChart() {
  const { habitLogs } = useHabits()

  // Generate last 7 days data
  const chartData = React.useMemo(() => {
    const data = []
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateString = date.toDateString()
      
      const dayLogs = habitLogs.filter(log => 
        new Date(log.completedAt).toDateString() === dateString
      )
      
      data.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        completions: dayLogs.length,
        date: dateString
      })
    }
    
    return data
  }, [habitLogs])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text-primary">Weekly Progress</h3>
        <div className="text-sm text-text-secondary">
          Last 7 days
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar 
              dataKey="completions" 
              fill="hsl(240 70% 50%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ProgressChart