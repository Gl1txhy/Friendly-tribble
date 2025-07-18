'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  DocumentDuplicateIcon,
  PencilIcon,
  PlusIcon,
  FunnelIcon,
  TagIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ChatBubbleLeftIcon,
  ShareIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface Caption {
  id: string
  title: string
  content: string
  pillar: string
  funnelStage: 'awareness' | 'interest' | 'consideration' | 'action'
  format: 'hook' | 'story' | 'cta' | 'educational' | 'engagement'
  tags: string[]
  placeholders: string[]
  created: string
  isCustom: boolean
}

interface UserOfferData {
  productName: string
  price: string
  benefit: string
  urgency: string
  testimonial: string
}

export default function CaptionsPage() {
  const [captions, setCaptions] = useState<Caption[]>([])
  const [filteredCaptions, setFilteredCaptions] = useState<Caption[]>([])
  const [selectedPillar, setSelectedPillar] = useState<string>('all')
  const [selectedFunnelStage, setSelectedFunnelStage] = useState<string>('all')
  const [selectedFormat, setSelectedFormat] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [editingCaption, setEditingCaption] = useState<string | null>(null)
  const [userOfferData, setUserOfferData] = useState<UserOfferData>({
    productName: '',
    price: '',
    benefit: '',
    urgency: '',
    testimonial: ''
  })
  const [newCaptionForm, setNewCaptionForm] = useState({
    title: '',
    content: '',
    pillar: '',
    funnelStage: 'awareness' as const,
    format: 'hook' as const,
    tags: ''
  })
  const [showAddForm, setShowAddForm] = useState(false)

  const pillars = ['Educational Content', 'Industry Insights', 'Success Stories', 'Community Building']
  const funnelStages = ['awareness', 'interest', 'consideration', 'action']
  const formats = ['hook', 'story', 'cta', 'educational', 'engagement']

  const defaultCaptions: Caption[] = [
    {
      id: '1',
      title: 'Problem Agitation Hook',
      content: 'Struggling with {problem}? You\'re not alone. 73% of {target_audience} face this exact challenge daily. But here\'s what most don\'t realize... 🧵',
      pillar: 'Educational Content',
      funnelStage: 'awareness',
      format: 'hook',
      tags: ['problem', 'statistics', 'thread'],
      placeholders: ['{problem}', '{target_audience}'],
      created: '2024-01-15',
      isCustom: false
    },
    {
      id: '2',
      title: 'Success Story Template',
      content: '🎉 CLIENT WIN: {client_name} just achieved {specific_result}!\n\nWhen they first came to me, they were struggling with {initial_problem}.\n\nIn just {timeframe}, we:\n✅ {achievement_1}\n✅ {achievement_2}\n✅ {achievement_3}\n\n"{testimonial}"\n\nReady for your own transformation? {cta}',
      pillar: 'Success Stories',
      funnelStage: 'consideration',
      format: 'story',
      tags: ['client', 'results', 'testimonial'],
      placeholders: ['{client_name}', '{specific_result}', '{initial_problem}', '{timeframe}', '{achievement_1}', '{achievement_2}', '{achievement_3}', '{testimonial}', '{cta}'],
      created: '2024-01-14',
      isCustom: false
    },
    {
      id: '3',
      title: 'Educational How-To',
      content: 'How to {desired_outcome} in {timeframe} (even if {common_objection}):\n\n1️⃣ {step_1}\n2️⃣ {step_2}\n3️⃣ {step_3}\n4️⃣ {step_4}\n\nBonus tip: {bonus_insight}\n\nSave this post for later! Which step resonates most with you?',
      pillar: 'Educational Content',
      funnelStage: 'interest',
      format: 'educational',
      tags: ['tutorial', 'steps', 'how-to'],
      placeholders: ['{desired_outcome}', '{timeframe}', '{common_objection}', '{step_1}', '{step_2}', '{step_3}', '{step_4}', '{bonus_insight}'],
      created: '2024-01-13',
      isCustom: false
    },
    {
      id: '4',
      title: 'Behind the Scenes Story',
      content: 'POV: It\'s {time} and I\'m {activity} because {reason}...\n\nMost people don\'t see the {hidden_aspect} that goes into {end_result}.\n\nHere\'s what my day actually looks like:\n\n• {daily_activity_1}\n• {daily_activity_2}\n• {daily_activity_3}\n\nThe reality? {honest_insight}\n\nWhat would you like to see more behind-the-scenes of?',
      pillar: 'Community Building',
      funnelStage: 'awareness',
      format: 'story',
      tags: ['bts', 'authentic', 'day-in-life'],
      placeholders: ['{time}', '{activity}', '{reason}', '{hidden_aspect}', '{end_result}', '{daily_activity_1}', '{daily_activity_2}', '{daily_activity_3}', '{honest_insight}'],
      created: '2024-01-12',
      isCustom: false
    },
    {
      id: '5',
      title: 'Urgency CTA',
      content: '⚡ LAST CHANCE: Only {time_remaining} left to {opportunity}\n\n{product_name} is closing at {deadline} and won\'t be available again until {next_availability}.\n\nWhat you get:\n🎯 {benefit_1}\n🎯 {benefit_2}\n🎯 {benefit_3}\n\nInvestment: Just {price} (normally {regular_price})\n\n"{client_testimonial}"\n\nReady? Link in bio or comment "{keyword}" below!',
      pillar: 'Success Stories',
      funnelStage: 'action',
      format: 'cta',
      tags: ['urgency', 'sale', 'limited-time'],
      placeholders: ['{time_remaining}', '{opportunity}', '{product_name}', '{deadline}', '{next_availability}', '{benefit_1}', '{benefit_2}', '{benefit_3}', '{price}', '{regular_price}', '{client_testimonial}', '{keyword}'],
      created: '2024-01-11',
      isCustom: false
    },
    {
      id: '6',
      title: 'Industry Insight Commentary',
      content: 'Hot take: {controversial_opinion} 🔥\n\nEveryone in {industry} is talking about {trend}, but here\'s what they\'re missing:\n\n{insight_1}\n\n{insight_2}\n\n{insight_3}\n\nMark my words: {prediction}\n\nAgree or disagree? Let me know in the comments 👇',
      pillar: 'Industry Insights',
      funnelStage: 'awareness',
      format: 'engagement',
      tags: ['opinion', 'industry', 'prediction'],
      placeholders: ['{controversial_opinion}', '{industry}', '{trend}', '{insight_1}', '{insight_2}', '{insight_3}', '{prediction}'],
      created: '2024-01-10',
      isCustom: false
    },
    {
      id: '7',
      title: 'Question Engagement',
      content: 'Quick question for my {audience_type} friends:\n\nWhat\'s your biggest struggle with {topic_area} right now?\n\nIs it:\nA) {option_a}\nB) {option_b}\nC) {option_c}\nD) Something else (tell me in comments!)\n\nI\'m creating {upcoming_content} and want to make sure I address what you need most!\n\nComment your letter below 👇',
      pillar: 'Community Building',
      funnelStage: 'interest',
      format: 'engagement',
      tags: ['question', 'poll', 'feedback'],
      placeholders: ['{audience_type}', '{topic_area}', '{option_a}', '{option_b}', '{option_c}', '{upcoming_content}'],
      created: '2024-01-09',
      isCustom: false
    },
    {
      id: '8',
      title: 'Mistake Prevention',
      content: '❌ MISTAKE ALERT: Stop doing {common_mistake} if you want {desired_outcome}\n\nI see this ALL the time with {target_audience}:\n\nThey think {misconception}, so they {wrong_action}.\n\nBut here\'s what actually works:\n\n✅ {solution_1}\n✅ {solution_2}\n✅ {solution_3}\n\nResult? {positive_outcome}\n\nWhich mistake have you been making? (No judgment here!)',
      pillar: 'Educational Content',
      funnelStage: 'interest',
      format: 'educational',
      tags: ['mistakes', 'correction', 'advice'],
      placeholders: ['{common_mistake}', '{desired_outcome}', '{target_audience}', '{misconception}', '{wrong_action}', '{solution_1}', '{solution_2}', '{solution_3}', '{positive_outcome}'],
      created: '2024-01-08',
      isCustom: false
    }
  ]

  useEffect(() => {
    // Initialize with default captions
    setCaptions(defaultCaptions)
    
    // Load user offer data
    const savedOfferData = localStorage.getItem('user_offer_data')
    if (savedOfferData) {
      setUserOfferData(JSON.parse(savedOfferData))
    }
  }, [])

  useEffect(() => {
    // Filter captions based on selected filters and search
    let filtered = captions

    if (selectedPillar !== 'all') {
      filtered = filtered.filter(caption => caption.pillar === selectedPillar)
    }

    if (selectedFunnelStage !== 'all') {
      filtered = filtered.filter(caption => caption.funnelStage === selectedFunnelStage)
    }

    if (selectedFormat !== 'all') {
      filtered = filtered.filter(caption => caption.format === selectedFormat)
    }

    if (searchQuery) {
      filtered = filtered.filter(caption => 
        caption.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        caption.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        caption.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    setFilteredCaptions(filtered)
  }, [captions, selectedPillar, selectedFunnelStage, selectedFormat, searchQuery])

  const replacePlaceholders = (content: string) => {
    let replacedContent = content

    // Replace with user offer data
    if (userOfferData.productName) {
      replacedContent = replacedContent.replace(/{product_name}/g, userOfferData.productName)
    }
    if (userOfferData.price) {
      replacedContent = replacedContent.replace(/{price}/g, userOfferData.price)
    }
    if (userOfferData.benefit) {
      replacedContent = replacedContent.replace(/{benefit_1}/g, userOfferData.benefit)
    }
    if (userOfferData.testimonial) {
      replacedContent = replacedContent.replace(/{client_testimonial}/g, userOfferData.testimonial)
      replacedContent = replacedContent.replace(/{testimonial}/g, userOfferData.testimonial)
    }

    return replacedContent
  }

  const copyToClipboard = (content: string) => {
    const processedContent = replacePlaceholders(content)
    navigator.clipboard.writeText(processedContent)
    toast.success('Caption copied to clipboard!')
  }

  const saveOfferData = () => {
    localStorage.setItem('user_offer_data', JSON.stringify(userOfferData))
    toast.success('Offer data saved!')
  }

  const addCustomCaption = () => {
    if (!newCaptionForm.title.trim() || !newCaptionForm.content.trim()) {
      toast.error('Please fill in title and content')
      return
    }

    const newCaption: Caption = {
      id: Date.now().toString(),
      title: newCaptionForm.title,
      content: newCaptionForm.content,
      pillar: newCaptionForm.pillar || pillars[0],
      funnelStage: newCaptionForm.funnelStage,
      format: newCaptionForm.format,
      tags: newCaptionForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      placeholders: extractPlaceholders(newCaptionForm.content),
      created: new Date().toISOString().split('T')[0],
      isCustom: true
    }

    setCaptions(prev => [newCaption, ...prev])
    setNewCaptionForm({ title: '', content: '', pillar: '', funnelStage: 'awareness', format: 'hook', tags: '' })
    setShowAddForm(false)
    toast.success('Custom caption added!')
  }

  const extractPlaceholders = (content: string): string[] => {
    const matches = content.match(/{[^}]+}/g)
    return matches ? [...new Set(matches)] : []
  }

  const updateCaption = (id: string, newContent: string) => {
    setCaptions(prev => prev.map(caption => 
      caption.id === id 
        ? { ...caption, content: newContent, placeholders: extractPlaceholders(newContent) }
        : caption
    ))
    setEditingCaption(null)
    toast.success('Caption updated!')
  }

  const getFunnelStageColor = (stage: string) => {
    switch (stage) {
      case 'awareness': return 'bg-blue-600/20 text-blue-300'
      case 'interest': return 'bg-green-600/20 text-green-300'
      case 'consideration': return 'bg-yellow-600/20 text-yellow-300'
      case 'action': return 'bg-red-600/20 text-red-300'
      default: return 'bg-gray-600/20 text-gray-300'
    }
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'hook': return '🎣'
      case 'story': return '📖'
      case 'cta': return '🎯'
      case 'educational': return '🎓'
      case 'engagement': return '💬'
      default: return '📝'
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            💬 Caption Library
          </h1>
          <p className="text-xl text-gray-300">
            Pre-written, editable captions organized by pillar, funnel stage, and format
          </p>
        </div>

        {/* Offer Data Setup */}
        <div className="glass-morphism rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">🔧 Your Offer Data</h3>
          <p className="text-gray-300 mb-6">Add your product information to automatically populate caption templates</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={userOfferData.productName}
              onChange={(e) => setUserOfferData(prev => ({ ...prev, productName: e.target.value }))}
              className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Price"
              value={userOfferData.price}
              onChange={(e) => setUserOfferData(prev => ({ ...prev, price: e.target.value }))}
              className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Main Benefit"
              value={userOfferData.benefit}
              onChange={(e) => setUserOfferData(prev => ({ ...prev, benefit: e.target.value }))}
              className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Urgency Text"
              value={userOfferData.urgency}
              onChange={(e) => setUserOfferData(prev => ({ ...prev, urgency: e.target.value }))}
              className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
            />
            <button
              onClick={saveOfferData}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Save Data
            </button>
          </div>
          
          <textarea
            placeholder="Client Testimonial"
            value={userOfferData.testimonial}
            onChange={(e) => setUserOfferData(prev => ({ ...prev, testimonial: e.target.value }))}
            className="w-full mt-4 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
            rows={2}
          />
        </div>

        {/* Filters and Search */}
        <div className="glass-morphism rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center">
              {/* Search */}
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search captions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* Pillar Filter */}
              <select
                value={selectedPillar}
                onChange={(e) => setSelectedPillar(e.target.value)}
                className="p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="all">All Pillars</option>
                {pillars.map(pillar => (
                  <option key={pillar} value={pillar} className="bg-gray-800">{pillar}</option>
                ))}
              </select>

              {/* Funnel Stage Filter */}
              <select
                value={selectedFunnelStage}
                onChange={(e) => setSelectedFunnelStage(e.target.value)}
                className="p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="all">All Stages</option>
                {funnelStages.map(stage => (
                  <option key={stage} value={stage} className="bg-gray-800 capitalize">{stage}</option>
                ))}
              </select>

              {/* Format Filter */}
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="p-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="all">All Formats</option>
                {formats.map(format => (
                  <option key={format} value={format} className="bg-gray-800 capitalize">{format}</option>
                ))}
              </select>
            </div>

            {/* Add Custom Caption Button */}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Custom
            </button>
          </div>

          {/* Add Custom Caption Form */}
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-white/5 rounded-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Caption Title"
                  value={newCaptionForm.title}
                  onChange={(e) => setNewCaptionForm(prev => ({ ...prev, title: e.target.value }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
                <select
                  value={newCaptionForm.pillar}
                  onChange={(e) => setNewCaptionForm(prev => ({ ...prev, pillar: e.target.value }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">Select Pillar</option>
                  {pillars.map(pillar => (
                    <option key={pillar} value={pillar} className="bg-gray-800">{pillar}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Tags (comma separated)"
                  value={newCaptionForm.tags}
                  onChange={(e) => setNewCaptionForm(prev => ({ ...prev, tags: e.target.value }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-4 mb-4">
                <select
                  value={newCaptionForm.funnelStage}
                  onChange={(e) => setNewCaptionForm(prev => ({ ...prev, funnelStage: e.target.value as any }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                >
                  {funnelStages.map(stage => (
                    <option key={stage} value={stage} className="bg-gray-800 capitalize">{stage}</option>
                  ))}
                </select>
                <select
                  value={newCaptionForm.format}
                  onChange={(e) => setNewCaptionForm(prev => ({ ...prev, format: e.target.value as any }))}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                >
                  {formats.map(format => (
                    <option key={format} value={format} className="bg-gray-800 capitalize">{format}</option>
                  ))}
                </select>
              </div>
              <textarea
                placeholder="Caption content (use {placeholder} for dynamic content)"
                value={newCaptionForm.content}
                onChange={(e) => setNewCaptionForm(prev => ({ ...prev, content: e.target.value }))}
                className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                rows={4}
              />
              <div className="flex gap-4 mt-4">
                <button
                  onClick={addCustomCaption}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Add Caption
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results Count */}
        <div className="text-center mb-6">
          <p className="text-gray-300">
            Showing {filteredCaptions.length} of {captions.length} captions
          </p>
        </div>

        {/* Captions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCaptions.map((caption) => (
            <motion.div
              key={caption.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-morphism rounded-lg p-6 hover:bg-white/10 transition-all duration-200"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-2 flex items-center">
                    <span className="mr-2">{getFormatIcon(caption.format)}</span>
                    {caption.title}
                    {caption.isCustom && (
                      <span className="ml-2 text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded">
                        Custom
                      </span>
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`text-xs px-2 py-1 rounded ${getFunnelStageColor(caption.funnelStage)}`}>
                      {caption.funnelStage}
                    </span>
                    <span className="text-xs bg-indigo-600/20 text-indigo-300 px-2 py-1 rounded">
                      {caption.pillar}
                    </span>
                    <span className="text-xs bg-gray-600/20 text-gray-300 px-2 py-1 rounded capitalize">
                      {caption.format}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setEditingCaption(editingCaption === caption.id ? null : caption.id)}
                    className="text-gray-400 hover:text-white p-2"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => copyToClipboard(caption.content)}
                    className="text-gray-400 hover:text-white p-2"
                  >
                    <DocumentDuplicateIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              {editingCaption === caption.id ? (
                <div>
                  <textarea
                    defaultValue={caption.content}
                    className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                    rows={6}
                    onBlur={(e) => updateCaption(caption.id, e.target.value)}
                  />
                </div>
              ) : (
                <div className="bg-black/20 rounded-lg p-4 mb-4">
                  <pre className="text-gray-300 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {replacePlaceholders(caption.content)}
                  </pre>
                </div>
              )}

              {/* Placeholders */}
              {caption.placeholders.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-400 mb-2">Available Placeholders:</h4>
                  <div className="flex flex-wrap gap-1">
                    {caption.placeholders.map((placeholder, index) => (
                      <span
                        key={index}
                        className="text-xs bg-yellow-600/20 text-yellow-300 px-2 py-1 rounded"
                      >
                        {placeholder}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {caption.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {caption.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-blue-600/20 text-blue-300 px-2 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredCaptions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No captions found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedPillar('all')
                setSelectedFunnelStage('all')
                setSelectedFormat('all')
                setSearchQuery('')
              }}
              className="mt-4 text-indigo-400 hover:text-indigo-300"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}