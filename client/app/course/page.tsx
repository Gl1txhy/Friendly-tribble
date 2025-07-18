'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  PlayCircleIcon, 
  CheckCircleIcon, 
  LockClosedIcon,
  DocumentTextIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import ReactPlayer from 'react-player'

interface CourseModule {
  id: number
  title: string
  description: string
  videoUrl: string
  worksheetPrompt: string
  isCompleted: boolean
  isUnlocked: boolean
  duration: string
}

export default function CoursePage() {
  const [currentModule, setCurrentModule] = useState<number>(1)
  const [modules, setModules] = useState<CourseModule[]>([
    {
      id: 1,
      title: '🎭 Brand Voice Discovery',
      description: 'Define your unique brand personality and communication style',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Demo URL
      worksheetPrompt: "If your brand were a person at a party, how would it act and speak? Describe their personality, tone, and what makes them memorable.",
      isCompleted: false,
      isUnlocked: true,
      duration: '12 min'
    },
    {
      id: 2,
      title: '🏛️ Content Pillars Foundation',
      description: 'Identify the core topics that align with your expertise and audience needs',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      worksheetPrompt: "What topics can you talk about endlessly that also serve your audience? List 3-5 content pillars that showcase your expertise.",
      isCompleted: false,
      isUnlocked: false,
      duration: '15 min'
    },
    {
      id: 3,
      title: '🚀 Funnel Strategy Blueprint',
      description: 'Map out your customer journey with strategic content placement',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      worksheetPrompt: "Design your content funnel: What content will you create for Awareness → Interest → Consideration → Action for each pillar?",
      isCompleted: false,
      isUnlocked: false,
      duration: '18 min'
    },
    {
      id: 4,
      title: '📅 Content Planning System',
      description: 'Create a sustainable content calendar that drives results',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      worksheetPrompt: "Plan your weekly content schedule: Which days will you post? What pillar/topic will you cover each day?",
      isCompleted: false,
      isUnlocked: false,
      duration: '14 min'
    },
    {
      id: 5,
      title: '📊 Launch & Optimization',
      description: 'Track performance and continuously improve your strategy',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      worksheetPrompt: "Define your success metrics: What KPIs will you track? How will you optimize your content strategy based on performance?",
      isCompleted: false,
      isUnlocked: false,
      duration: '16 min'
    }
  ])

  const [worksheetAnswers, setWorksheetAnswers] = useState<Record<number, string>>({})
  const [isVideoCompleted, setIsVideoCompleted] = useState(false)

  const completeModule = (moduleId: number) => {
    setModules(prevModules => 
      prevModules.map(module => {
        if (module.id === moduleId) {
          return { ...module, isCompleted: true }
        }
        if (module.id === moduleId + 1) {
          return { ...module, isUnlocked: true }
        }
        return module
      })
    )
  }

  const handleWorksheetSubmit = (moduleId: number) => {
    if (worksheetAnswers[moduleId]?.trim()) {
      completeModule(moduleId)
      // Save to local storage or API
      localStorage.setItem(`worksheet_${moduleId}`, worksheetAnswers[moduleId])
    }
  }

  const calculateProgress = () => {
    const completedCount = modules.filter(m => m.isCompleted).length
    return (completedCount / modules.length) * 100
  }

  useEffect(() => {
    // Load saved worksheet answers
    modules.forEach(module => {
      const saved = localStorage.getItem(`worksheet_${module.id}`)
      if (saved) {
        setWorksheetAnswers(prev => ({ ...prev, [module.id]: saved }))
      }
    })
  }, [])

  const currentModuleData = modules.find(m => m.id === currentModule)

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            📚 5-Step Content Strategy Course
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Master the fundamentals of content strategy with our progressive learning system
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Progress</span>
              <span>{Math.round(calculateProgress())}% Complete</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <motion.div
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full progress-bar"
                style={{ width: `${calculateProgress()}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${calculateProgress()}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Module List */}
          <div className="lg:col-span-1">
            <div className="glass-morphism rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Course Modules</h2>
              <div className="space-y-4">
                {modules.map((module) => (
                  <motion.button
                    key={module.id}
                    onClick={() => module.isUnlocked && setCurrentModule(module.id)}
                    className={`w-full p-4 rounded-lg text-left transition-all duration-200 ${
                      currentModule === module.id
                        ? 'bg-indigo-600/20 border-2 border-indigo-500'
                        : module.isUnlocked
                        ? 'bg-white/5 hover:bg-white/10 border border-white/10'
                        : 'bg-gray-800/50 border border-gray-700 cursor-not-allowed'
                    }`}
                    disabled={!module.isUnlocked}
                    whileHover={module.isUnlocked ? { scale: 1.02 } : {}}
                    whileTap={module.isUnlocked ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-1 ${
                          module.isUnlocked ? 'text-white' : 'text-gray-500'
                        }`}>
                          {module.title}
                        </h3>
                        <p className={`text-sm ${
                          module.isUnlocked ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {module.description}
                        </p>
                        <p className={`text-xs mt-2 ${
                          module.isUnlocked ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Duration: {module.duration}
                        </p>
                      </div>
                      <div className="ml-3">
                        {module.isCompleted ? (
                          <CheckCircleIcon className="h-6 w-6 text-green-500" />
                        ) : module.isUnlocked ? (
                          <PlayCircleIcon className="h-6 w-6 text-indigo-400" />
                        ) : (
                          <LockClosedIcon className="h-6 w-6 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentModuleData && (
              <div className="space-y-8">
                
                {/* Video Player */}
                <div className="glass-morphism rounded-2xl p-6">
                  <h2 className="text-2xl font-bold text-white mb-4">
                    {currentModuleData.title}
                  </h2>
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <ReactPlayer
                      url={currentModuleData.videoUrl}
                      width="100%"
                      height="100%"
                      controls
                      onEnded={() => setIsVideoCompleted(true)}
                    />
                  </div>
                </div>

                {/* Worksheet */}
                <div className="glass-morphism rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <DocumentTextIcon className="h-6 w-6 text-indigo-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">Reflection Worksheet</h3>
                  </div>
                  
                  <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-lg p-4 mb-6">
                    <p className="text-gray-300">{currentModuleData.worksheetPrompt}</p>
                  </div>

                  <textarea
                    value={worksheetAnswers[currentModuleData.id] || ''}
                    onChange={(e) => setWorksheetAnswers(prev => ({
                      ...prev,
                      [currentModuleData.id]: e.target.value
                    }))}
                    placeholder="Write your thoughts and strategy here..."
                    className="w-full h-32 p-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                  />

                  <div className="mt-6 flex justify-between items-center">
                    <div className="text-sm text-gray-400">
                      {currentModuleData.isCompleted ? (
                        <span className="text-green-400">✅ Module Completed</span>
                      ) : (
                        <span>Complete the worksheet to unlock the next module</span>
                      )}
                    </div>
                    
                    {!currentModuleData.isCompleted && (
                      <button
                        onClick={() => handleWorksheetSubmit(currentModuleData.id)}
                        disabled={!worksheetAnswers[currentModuleData.id]?.trim()}
                        className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
                      >
                        Complete Module
                        <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}