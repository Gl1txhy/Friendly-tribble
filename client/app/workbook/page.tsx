'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  CalendarIcon, 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  DocumentArrowDownIcon,
  FunnelIcon,
  TagIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import toast from 'react-hot-toast'

interface ContentBlock {
  id: string
  title: string
  type: 'post' | 'story' | 'video' | 'blog'
  pillar: string
  description: string
  scheduled: boolean
  date?: string
  time?: string
}

interface IdeaLibraryItem {
  id: string
  title: string
  description: string
  pillar: string
  tags: string[]
  created: string
  status: 'draft' | 'planned' | 'published'
}

interface StrategyField {
  brandVoice: string
  contentPillars: string[]
  targetAudience: string
  goals: string[]
  kpis: string[]
}

export default function WorkbookPage() {
  const [activeTab, setActiveTab] = useState<'strategy' | 'calendar' | 'ideas'>('strategy')
  const [strategyFields, setStrategyFields] = useState<StrategyField>({
    brandVoice: '',
    contentPillars: [''],
    targetAudience: '',
    goals: [''],
    kpis: ['']
  })
  
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([
    {
      id: '1',
      title: 'Monday Motivation Post',
      type: 'post',
      pillar: 'Community Building',
      description: 'Inspiring quote with personal story',
      scheduled: false
    },
    {
      id: '2',
      title: 'Tutorial Tuesday',
      type: 'video',
      pillar: 'Educational Content',
      description: 'Step-by-step guide on industry topic',
      scheduled: false
    },
    {
      id: '3',
      title: 'Success Story Feature',
      type: 'post',
      pillar: 'Success Stories',
      description: 'Client transformation showcase',
      scheduled: false
    }
  ])

  const [ideaLibrary, setIdeaLibrary] = useState<IdeaLibraryItem[]>([
    {
      id: '1',
      title: '5 Content Mistakes That Kill Engagement',
      description: 'Educational post about common content pitfalls',
      pillar: 'Educational Content',
      tags: ['engagement', 'tips', 'mistakes'],
      created: '2024-01-15',
      status: 'draft'
    },
    {
      id: '2',
      title: 'Behind the Scenes: My Content Creation Process',
      description: 'Show the real process behind content creation',
      pillar: 'Community Building',
      tags: ['bts', 'process', 'authentic'],
      created: '2024-01-14',
      status: 'planned'
    }
  ])

  const [selectedPillar, setSelectedPillar] = useState<string>('all')
  const [newIdeaForm, setNewIdeaForm] = useState({
    title: '',
    description: '',
    pillar: '',
    tags: ''
  })

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const contentTypes = ['post', 'story', 'video', 'blog']
  const defaultPillars = ['Educational Content', 'Industry Insights', 'Success Stories', 'Community Building']

  // Calendar state
  const [calendarData, setCalendarData] = useState<Record<string, ContentBlock[]>>({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
  })

  const updateStrategyField = (field: keyof StrategyField, value: any) => {
    setStrategyFields(prev => ({ ...prev, [field]: value }))
    // Auto-save to localStorage
    localStorage.setItem('strategy_fields', JSON.stringify({ ...strategyFields, [field]: value }))
  }

  const addArrayItem = (field: 'contentPillars' | 'goals' | 'kpis') => {
    const newArray = [...strategyFields[field], '']
    updateStrategyField(field, newArray)
  }

  const updateArrayItem = (field: 'contentPillars' | 'goals' | 'kpis', index: number, value: string) => {
    const newArray = [...strategyFields[field]]
    newArray[index] = value
    updateStrategyField(field, newArray)
  }

  const removeArrayItem = (field: 'contentPillars' | 'goals' | 'kpis', index: number) => {
    const newArray = strategyFields[field].filter((_, i) => i !== index)
    updateStrategyField(field, newArray)
  }

  const onDragEnd = (result: any) => {
    if (!result.destination) return

    const { source, destination } = result

    if (source.droppableId === 'content-blocks' && destination.droppableId !== 'content-blocks') {
      // Moving from unscheduled to calendar
      const draggedBlock = contentBlocks.find(block => block.id === result.draggableId)
      if (draggedBlock) {
        const updatedBlock = {
          ...draggedBlock,
          scheduled: true,
          date: destination.droppableId
        }
        
        setCalendarData(prev => ({
          ...prev,
          [destination.droppableId]: [...prev[destination.droppableId], updatedBlock]
        }))
        
        setContentBlocks(prev => prev.filter(block => block.id !== result.draggableId))
      }
    } else if (source.droppableId !== 'content-blocks' && destination.droppableId === 'content-blocks') {
      // Moving from calendar back to unscheduled
      const sourceDay = source.droppableId
      const draggedBlock = calendarData[sourceDay][source.index]
      
      setContentBlocks(prev => [...prev, { ...draggedBlock, scheduled: false, date: undefined }])
      setCalendarData(prev => ({
        ...prev,
        [sourceDay]: prev[sourceDay].filter((_, index) => index !== source.index)
      }))
    } else if (source.droppableId !== destination.droppableId && source.droppableId !== 'content-blocks') {
      // Moving between calendar days
      const sourceDay = source.droppableId
      const destDay = destination.droppableId
      const draggedBlock = calendarData[sourceDay][source.index]
      
      setCalendarData(prev => ({
        ...prev,
        [sourceDay]: prev[sourceDay].filter((_, index) => index !== source.index),
        [destDay]: [...prev[destDay], { ...draggedBlock, date: destDay }]
      }))
    }
  }

  const addNewIdea = () => {
    if (!newIdeaForm.title.trim()) {
      toast.error('Please enter a title for your idea')
      return
    }

    const newIdea: IdeaLibraryItem = {
      id: Date.now().toString(),
      title: newIdeaForm.title,
      description: newIdeaForm.description,
      pillar: newIdeaForm.pillar || 'Educational Content',
      tags: newIdeaForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      created: new Date().toISOString().split('T')[0],
      status: 'draft'
    }

    setIdeaLibrary(prev => [newIdea, ...prev])
    setNewIdeaForm({ title: '', description: '', pillar: '', tags: '' })
    toast.success('New idea added!')
  }

  const exportToPDF = () => {
    // This would integrate with a PDF generation library
    toast.success('Strategy exported to PDF! (Feature coming soon)')
  }

  const filteredIdeas = selectedPillar === 'all' 
    ? ideaLibrary 
    : ideaLibrary.filter(idea => idea.pillar === selectedPillar)

  useEffect(() => {
    // Load saved data from localStorage
    const saved = localStorage.getItem('strategy_fields')
    if (saved) {
      setStrategyFields(JSON.parse(saved))
    }
  }, [])

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            📝 Interactive Workbook & Planner
          </h1>
          <p className="text-xl text-gray-300">
            Build, organize, and execute your content strategy
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="glass-morphism rounded-lg p-1">
            <button
              onClick={() => setActiveTab('strategy')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'strategy'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              🎯 Strategy Builder
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'calendar'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              📅 Content Calendar
            </button>
            <button
              onClick={() => setActiveTab('ideas')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'ideas'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              💡 Idea Library
            </button>
          </div>
        </div>

        {/* Strategy Builder Tab */}
        {activeTab === 'strategy' && (
          <div className="space-y-8">
            
            {/* Export Button */}
            <div className="flex justify-end">
              <button
                onClick={exportToPDF}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
              >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Export to PDF
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Brand Voice */}
              <div className="glass-morphism rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">🎭 Brand Voice</h3>
                <textarea
                  value={strategyFields.brandVoice}
                  onChange={(e) => updateStrategyField('brandVoice', e.target.value)}
                  placeholder="Describe your brand's personality, tone, and communication style..."
                  className="w-full h-32 p-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* Target Audience */}
              <div className="glass-morphism rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">👥 Target Audience</h3>
                <textarea
                  value={strategyFields.targetAudience}
                  onChange={(e) => updateStrategyField('targetAudience', e.target.value)}
                  placeholder="Describe your ideal audience, their challenges, and interests..."
                  className="w-full h-32 p-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* Content Pillars */}
              <div className="glass-morphism rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">🏛️ Content Pillars</h3>
                  <button
                    onClick={() => addArrayItem('contentPillars')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {strategyFields.contentPillars.map((pillar, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={pillar}
                        onChange={(e) => updateArrayItem('contentPillars', index, e.target.value)}
                        placeholder={`Content Pillar ${index + 1}`}
                        className="flex-1 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                      />
                      {strategyFields.contentPillars.length > 1 && (
                        <button
                          onClick={() => removeArrayItem('contentPillars', index)}
                          className="text-red-400 hover:text-red-300 p-2"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div className="glass-morphism rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">🎯 Goals</h3>
                  <button
                    onClick={() => addArrayItem('goals')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {strategyFields.goals.map((goal, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={goal}
                        onChange={(e) => updateArrayItem('goals', index, e.target.value)}
                        placeholder={`Goal ${index + 1}`}
                        className="flex-1 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                      />
                      {strategyFields.goals.length > 1 && (
                        <button
                          onClick={() => removeArrayItem('goals', index)}
                          className="text-red-400 hover:text-red-300 p-2"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* KPIs */}
              <div className="glass-morphism rounded-2xl p-6 lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">📊 Key Performance Indicators (KPIs)</h3>
                  <button
                    onClick={() => addArrayItem('kpis')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {strategyFields.kpis.map((kpi, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={kpi}
                        onChange={(e) => updateArrayItem('kpis', index, e.target.value)}
                        placeholder={`KPI ${index + 1} (e.g., engagement rate, leads generated)`}
                        className="flex-1 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                      />
                      {strategyFields.kpis.length > 1 && (
                        <button
                          onClick={() => removeArrayItem('kpis', index)}
                          className="text-red-400 hover:text-red-300 p-2"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Calendar Tab */}
        {activeTab === 'calendar' && (
          <div className="space-y-8">
            <DragDropContext onDragEnd={onDragEnd}>
              
              {/* Unscheduled Content Blocks */}
              <div className="glass-morphism rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">📦 Content Blocks</h3>
                <p className="text-gray-300 mb-4">Drag content blocks to schedule them on specific days</p>
                
                <Droppable droppableId="content-blocks" direction="horizontal">
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="flex flex-wrap gap-4 min-h-[100px] p-4 border-2 border-dashed border-gray-600 rounded-lg"
                    >
                      {contentBlocks.map((block, index) => (
                        <Draggable key={block.id} draggableId={block.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white/10 rounded-lg p-4 w-64 cursor-move transition-all duration-200 ${
                                snapshot.isDragging ? 'rotate-3 scale-105' : ''
                              }`}
                            >
                              <h4 className="font-semibold text-white mb-2">{block.title}</h4>
                              <p className="text-gray-300 text-sm mb-2">{block.description}</p>
                              <div className="flex justify-between items-center">
                                <span className="text-xs bg-indigo-600/20 text-indigo-300 px-2 py-1 rounded">
                                  {block.type}
                                </span>
                                <span className="text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded">
                                  {block.pillar}
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>

              {/* Weekly Calendar */}
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {weekDays.map((day) => (
                  <Droppable key={day} droppableId={day}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`glass-morphism rounded-lg p-4 min-h-[300px] transition-all duration-200 ${
                          snapshot.isDraggingOver ? 'bg-indigo-600/20 border-indigo-500' : ''
                        }`}
                      >
                        <h3 className="font-bold text-white mb-4 text-center">{day}</h3>
                        <div className="space-y-3">
                          {calendarData[day].map((block, index) => (
                            <Draggable key={block.id} draggableId={block.id} index={index}>
                              {(provided) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className="bg-white/10 rounded-lg p-3 cursor-move"
                                >
                                  <h4 className="font-semibold text-white text-sm mb-1">{block.title}</h4>
                                  <p className="text-gray-300 text-xs mb-2">{block.description}</p>
                                  <div className="flex justify-between">
                                    <span className="text-xs bg-indigo-600/20 text-indigo-300 px-1 py-0.5 rounded">
                                      {block.type}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      </div>
                    )}
                  </Droppable>
                ))}
              </div>
            </DragDropContext>
          </div>
        )}

        {/* Idea Library Tab */}
        {activeTab === 'ideas' && (
          <div className="space-y-8">
            
            {/* Add New Idea Form */}
            <div className="glass-morphism rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">➕ Add New Idea</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newIdeaForm.title}
                  onChange={(e) => setNewIdeaForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Idea title..."
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
                <select
                  value={newIdeaForm.pillar}
                  onChange={(e) => setNewIdeaForm(prev => ({ ...prev, pillar: e.target.value }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">Select pillar...</option>
                  {defaultPillars.map(pillar => (
                    <option key={pillar} value={pillar} className="bg-gray-800">{pillar}</option>
                  ))}
                </select>
                <textarea
                  value={newIdeaForm.description}
                  onChange={(e) => setNewIdeaForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Description..."
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={newIdeaForm.tags}
                  onChange={(e) => setNewIdeaForm(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="Tags (comma separated)..."
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <button
                onClick={addNewIdea}
                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Add Idea
              </button>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-4 items-center">
              <select
                value={selectedPillar}
                onChange={(e) => setSelectedPillar(e.target.value)}
                className="p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="all">All Pillars</option>
                {defaultPillars.map(pillar => (
                  <option key={pillar} value={pillar} className="bg-gray-800">{pillar}</option>
                ))}
              </select>
            </div>

            {/* Ideas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIdeas.map((idea) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-morphism rounded-lg p-6 hover:bg-white/10 transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-white">{idea.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      idea.status === 'draft' ? 'bg-gray-600/20 text-gray-300' :
                      idea.status === 'planned' ? 'bg-yellow-600/20 text-yellow-300' :
                      'bg-green-600/20 text-green-300'
                    }`}>
                      {idea.status}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4">{idea.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {idea.tags.map((tag, index) => (
                      <span key={index} className="text-xs bg-indigo-600/20 text-indigo-300 px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>{idea.pillar}</span>
                    <span>{idea.created}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}