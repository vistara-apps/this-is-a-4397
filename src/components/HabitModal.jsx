import React, { useState } from 'react'
import { X, Clock, Droplets, Timer, Zap, Coffee, Target } from 'lucide-react'
import { useHabits } from '../contexts/HabitContext'

const habitTemplates = [
  {
    id: 'water',
    name: 'Drink Water',
    description: 'Stay hydrated throughout the day',
    icon: Droplets,
    category: 'water',
    defaultReminder: {
      enabled: true,
      type: 'interval',
      intervalHours: 2,
      startTime: 8,
      endTime: 20
    }
  },
  {
    id: 'break',
    name: 'Take a Break',
    description: 'Stand up and stretch every hour',
    icon: Timer,
    category: 'break',
    defaultReminder: {
      enabled: true,
      type: 'interval',
      intervalHours: 1,
      startTime: 9,
      endTime: 17
    }
  },
  {
    id: 'exercise',
    name: 'Exercise',
    description: 'Daily physical activity',
    icon: Zap,
    category: 'exercise',
    defaultReminder: {
      enabled: true,
      type: 'specific',
      times: ['07:00', '18:00']
    }
  },
  {
    id: 'custom',
    name: 'Custom Habit',
    description: 'Create your own habit',
    icon: Target,
    category: 'custom'
  }
]

function HabitModal({ onClose }) {
  const { addHabit } = useHabits()
  const [step, setStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [habitData, setHabitData] = useState({
    name: '',
    description: '',
    category: '',
    reminderSettings: {
      enabled: false,
      type: 'interval',
      intervalHours: 2,
      startTime: 9,
      endTime: 17,
      times: []
    }
  })

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    setHabitData({
      name: template.name,
      description: template.description,
      category: template.category,
      reminderSettings: template.defaultReminder || {
        enabled: false,
        type: 'interval',
        intervalHours: 2,
        startTime: 9,
        endTime: 17,
        times: []
      }
    })
    setStep(2)
  }

  const handleSave = () => {
    if (habitData.name.trim()) {
      addHabit(habitData)
      onClose()
    }
  }

  const addReminderTime = () => {
    setHabitData(prev => ({
      ...prev,
      reminderSettings: {
        ...prev.reminderSettings,
        times: [...prev.reminderSettings.times, '09:00']
      }
    }))
  }

  const updateReminderTime = (index, time) => {
    setHabitData(prev => ({
      ...prev,
      reminderSettings: {
        ...prev.reminderSettings,
        times: prev.reminderSettings.times.map((t, i) => i === index ? time : t)
      }
    }))
  }

  const removeReminderTime = (index) => {
    setHabitData(prev => ({
      ...prev,
      reminderSettings: {
        ...prev.reminderSettings,
        times: prev.reminderSettings.times.filter((_, i) => i !== index)
      }
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {step === 1 ? 'Choose a Habit Template' : 'Customize Your Habit'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-3">
              {habitTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className="w-full p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <template.icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Habit Name
                  </label>
                  <input
                    type="text"
                    value={habitData.name}
                    onChange={(e) => setHabitData(prev => ({ ...prev, name: e.target.value }))}
                    className="input"
                    placeholder="e.g., Drink Water"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={habitData.description}
                    onChange={(e) => setHabitData(prev => ({ ...prev, description: e.target.value }))}
                    className="input"
                    rows={3}
                    placeholder="Why is this habit important to you?"
                  />
                </div>
              </div>

              {/* Reminder Settings */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Smart Reminders
                  </label>
                  <input
                    type="checkbox"
                    checked={habitData.reminderSettings.enabled}
                    onChange={(e) => setHabitData(prev => ({
                      ...prev,
                      reminderSettings: {
                        ...prev.reminderSettings,
                        enabled: e.target.checked
                      }
                    }))}
                    className="w-4 h-4 text-primary"
                  />
                </div>

                {habitData.reminderSettings.enabled && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reminder Type
                      </label>
                      <select
                        value={habitData.reminderSettings.type}
                        onChange={(e) => setHabitData(prev => ({
                          ...prev,
                          reminderSettings: {
                            ...prev.reminderSettings,
                            type: e.target.value
                          }
                        }))}
                        className="input"
                      >
                        <option value="interval">Regular Intervals</option>
                        <option value="specific">Specific Times</option>
                      </select>
                    </div>

                    {habitData.reminderSettings.type === 'interval' ? (
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Every (hours)
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="24"
                            value={habitData.reminderSettings.intervalHours}
                            onChange={(e) => setHabitData(prev => ({
                              ...prev,
                              reminderSettings: {
                                ...prev.reminderSettings,
                                intervalHours: parseInt(e.target.value)
                              }
                            }))}
                            className="input"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Start
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="23"
                            value={habitData.reminderSettings.startTime}
                            onChange={(e) => setHabitData(prev => ({
                              ...prev,
                              reminderSettings: {
                                ...prev.reminderSettings,
                                startTime: parseInt(e.target.value)
                              }
                            }))}
                            className="input"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            End
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="23"
                            value={habitData.reminderSettings.endTime}
                            onChange={(e) => setHabitData(prev => ({
                              ...prev,
                              reminderSettings: {
                                ...prev.reminderSettings,
                                endTime: parseInt(e.target.value)
                              }
                            }))}
                            className="input"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-medium text-gray-700">
                            Reminder Times
                          </label>
                          <button
                            onClick={addReminderTime}
                            className="text-primary hover:text-blue-700 text-sm font-medium"
                          >
                            + Add Time
                          </button>
                        </div>
                        <div className="space-y-2">
                          {habitData.reminderSettings.times.map((time, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <input
                                type="time"
                                value={time}
                                onChange={(e) => updateReminderTime(index, e.target.value)}
                                className="input flex-1"
                              />
                              <button
                                onClick={() => removeReminderTime(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="btn btn-secondary"
            >
              Back
            </button>
          )}
          <div className="flex space-x-3 ml-auto">
            <button
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>
            {step === 2 && (
              <button
                onClick={handleSave}
                disabled={!habitData.name.trim()}
                className="btn btn-primary"
              >
                Create Habit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HabitModal