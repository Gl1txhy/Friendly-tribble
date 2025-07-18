'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  SparklesIcon, 
  ArrowRightIcon,
  DocumentDuplicateIcon,
  CheckIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'
import { Brain, Target, Megaphone, Users } from 'lucide-react'
import toast from 'react-hot-toast'

interface StrategyForm {
  productName: string
  targetAudience: string
  goals: string
  toneOfVoice: string
  industry: string
  currentChallenges: string
}

interface GeneratedStrategy {
  brandVoice: {
    description: string
    characteristics: string[]
    doAndDonts: { do: string[]; dont: string[] }
  }
  contentPillars: Array<{
    title: string
    description: string
    topicIdeas: string[]
  }>
  funnelStrategy: {
    awareness: string[]
    interest: string[]
    consideration: string[]
    action: string[]
  }
  contentIdeas: Array<{
    title: string
    type: string
    pillar: string
    description: string
  }>
}

export default function AIGeneratorPage() {
  const [formData, setFormData] = useState<StrategyForm>({
    productName: '',
    targetAudience: '',
    goals: '',
    toneOfVoice: '',
    industry: '',
    currentChallenges: ''
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedStrategy, setGeneratedStrategy] = useState<GeneratedStrategy | null>(null)
  const [activeTab, setActiveTab] = useState<'form' | 'results'>('form')

  const toneOptions = [
    'Professional & Authoritative',
    'Friendly & Conversational',
    'Inspiring & Motivational',
    'Educational & Informative',
    'Playful & Creative',
    'Empathetic & Supportive'
  ]

  const handleInputChange = (field: keyof StrategyForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generateStrategy = async () => {
    if (!formData.productName || !formData.targetAudience || !formData.goals) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsGenerating(true)

    try {
      // Simulate AI generation (replace with actual OpenAI API call)
      await new Promise(resolve => setTimeout(resolve, 3000))

      const mockStrategy: GeneratedStrategy = {
        brandVoice: {
          description: `Your brand voice combines ${formData.toneOfVoice.toLowerCase()} communication with deep expertise in ${formData.industry}. You speak as a trusted advisor who understands the challenges of ${formData.targetAudience} and provides actionable solutions.`,
          characteristics: [
            'Clear and direct communication',
            'Industry expertise with practical application',
            'Empathetic understanding of audience pain points',
            'Solution-focused messaging',
            'Authentic and trustworthy tone'
          ],
          doAndDonts: {
            do: [
              'Use specific examples and case studies',
              'Address pain points directly',
              'Provide actionable advice',
              'Show personality and authenticity',
              'Engage with your community regularly'
            ],
            dont: [
              'Use industry jargon without explanation',
              'Make promises you can\'t keep',
              'Ignore negative feedback',
              'Copy competitors directly',
              'Post without adding value'
            ]
          }
        },
        contentPillars: [
          {
            title: '🎯 Industry Insights',
            description: 'Share your expertise and industry knowledge to establish authority',
            topicIdeas: [
              'Latest trends in your industry',
              'Common misconceptions debunked',
              'Future predictions and analysis',
              'Behind-the-scenes insights',
              'Industry news commentary'
            ]
          },
          {
            title: '💡 Educational Content',
            description: 'Teach your audience valuable skills and knowledge',
            topicIdeas: [
              'How-to tutorials and guides',
              'Tips and best practices',
              'Common mistakes to avoid',
              'Tools and resources recommendations',
              'Step-by-step processes'
            ]
          },
          {
            title: '🏆 Success Stories',
            description: 'Share victories, case studies, and social proof',
            topicIdeas: [
              'Client success stories',
              'Before and after transformations',
              'Testimonials and reviews',
              'Personal achievement stories',
              'Community wins and celebrations'
            ]
          },
          {
            title: '👥 Community Building',
            description: 'Foster connection and engagement with your audience',
            topicIdeas: [
              'Ask questions and start conversations',
              'Share personal stories and experiences',
              'User-generated content features',
              'Community challenges and activities',
              'Behind-the-scenes content'
            ]
          }
        ],
        funnelStrategy: {
          awareness: [
            'Educational blog posts and tutorials',
            'Industry trend discussions',
            'Free valuable resources and guides',
            'Social media engagement posts',
            'Podcast or video content'
          ],
          interest: [
            'In-depth case studies',
            'Webinars and live sessions',
            'Email newsletter with exclusive insights',
            'Free mini-courses or workshops',
            'Community building initiatives'
          ],
          consideration: [
            'Product demonstrations and walkthroughs',
            'Customer testimonials and reviews',
            'Comparison content and guides',
            'Free consultations or audits',
            'Limited-time offers and bonuses'
          ],
          action: [
            'Clear call-to-action messaging',
            'Limited-time promotions',
            'Social proof and urgency',
            'Easy purchase process',
            'Follow-up sequences and onboarding'
          ]
        },
        contentIdeas: [
          {
            title: '5 Common Mistakes in [Your Industry] (And How to Avoid Them)',
            type: 'Educational Post',
            pillar: 'Educational Content',
            description: 'Share common pitfalls in your industry with practical solutions'
          },
          {
            title: 'Behind the Scenes: How We Achieved [Specific Result]',
            type: 'Success Story',
            pillar: 'Success Stories',
            description: 'Document your process and results to build credibility'
          },
          {
            title: 'The Ultimate Guide to [Relevant Topic]',
            type: 'Long-form Content',
            pillar: 'Educational Content',
            description: 'Comprehensive resource that positions you as an expert'
          },
          {
            title: 'What Do You Think About [Current Industry Trend]?',
            type: 'Engagement Post',
            pillar: 'Community Building',
            description: 'Start conversations around relevant industry topics'
          },
          {
            title: 'Client Spotlight: How [Client Name] Achieved [Result]',
            type: 'Case Study',
            pillar: 'Success Stories',
            description: 'Detailed success story showcasing your expertise'
          },
          {
            title: 'Monday Motivation: Overcoming [Common Challenge]',
            type: 'Inspirational Post',
            pillar: 'Community Building',
            description: 'Motivational content that resonates with your audience'
          },
          {
            title: 'Tools I Use Daily for [Specific Task]',
            type: 'Resource Share',
            pillar: 'Educational Content',
            description: 'Helpful tool recommendations with personal insights'
          },
          {
            title: 'Industry Prediction: What 2024 Holds for [Your Field]',
            type: 'Thought Leadership',
            pillar: 'Industry Insights',
            description: 'Share your expertise through future predictions'
          },
          {
            title: 'Ask Me Anything: [Your Expertise Area]',
            type: 'Interactive Content',
            pillar: 'Community Building',
            description: 'Engage directly with your audience through Q&A'
          },
          {
            title: 'Before & After: [Transformation Story]',
            type: 'Visual Story',
            pillar: 'Success Stories',
            description: 'Visual proof of your impact and expertise'
          }
        ]
      }

      setGeneratedStrategy(mockStrategy)
      setActiveTab('results')
      toast.success('Strategy generated successfully!')

    } catch (error) {
      toast.error('Failed to generate strategy. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const saveStrategy = () => {
    if (generatedStrategy) {
      localStorage.setItem('ai_generated_strategy', JSON.stringify(generatedStrategy))
      toast.success('Strategy saved to your profile!')
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center">
            <Brain className="h-10 w-10 mr-3 text-indigo-400" />
            🧠 AI Strategy Generator
          </h1>
          <p className="text-xl text-gray-300">
            Generate a personalized content strategy powered by advanced AI
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="glass-morphism rounded-lg p-1">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'form'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              📝 Strategy Form
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'results'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
              disabled={!generatedStrategy}
            >
              ✨ Generated Strategy
            </button>
          </div>
        </div>

        {activeTab === 'form' ? (
          /* Strategy Form */
          <div className="max-w-4xl mx-auto">
            <div className="glass-morphism rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Basic Information */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-4">📋 Basic Information</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Product/Service Name *
                    </label>
                    <input
                      type="text"
                      value={formData.productName}
                      onChange={(e) => handleInputChange('productName', e.target.value)}
                      placeholder="e.g., Digital Marketing Course"
                      className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Target Audience *
                    </label>
                    <textarea
                      value={formData.targetAudience}
                      onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                      placeholder="e.g., Small business owners, entrepreneurs, marketing professionals..."
                      className="w-full h-24 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Primary Goals *
                    </label>
                    <textarea
                      value={formData.goals}
                      onChange={(e) => handleInputChange('goals', e.target.value)}
                      placeholder="e.g., Increase brand awareness, generate leads, build authority..."
                      className="w-full h-24 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Tone and Style */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-4">🎨 Tone & Style</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tone of Voice
                    </label>
                    <select
                      value={formData.toneOfVoice}
                      onChange={(e) => handleInputChange('toneOfVoice', e.target.value)}
                      className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="">Select tone of voice</option>
                      {toneOptions.map(tone => (
                        <option key={tone} value={tone} className="bg-gray-800">
                          {tone}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Industry/Niche
                    </label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                      placeholder="e.g., Digital Marketing, Health & Wellness, Technology..."
                      className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Challenges
                    </label>
                    <textarea
                      value={formData.currentChallenges}
                      onChange={(e) => handleInputChange('currentChallenges', e.target.value)}
                      placeholder="e.g., Low engagement, inconsistent posting, unclear messaging..."
                      className="w-full h-24 p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <div className="mt-8 text-center">
                <button
                  onClick={generateStrategy}
                  disabled={isGenerating || !formData.productName || !formData.targetAudience || !formData.goals}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 flex items-center mx-auto"
                >
                  {isGenerating ? (
                    <>
                      <SparklesIcon className="animate-spin h-6 w-6 mr-2" />
                      Generating Strategy...
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="h-6 w-6 mr-2" />
                      Generate AI Strategy
                      <ArrowRightIcon className="ml-2 h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Generated Results */
          generatedStrategy && (
            <div className="space-y-8">
              
              {/* Action Buttons */}
              <div className="flex justify-center space-x-4 mb-8">
                <button
                  onClick={saveStrategy}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
                >
                  <CheckIcon className="h-5 w-5 mr-2" />
                  Save Strategy
                </button>
                <button
                  onClick={() => setActiveTab('form')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Generate New Strategy
                </button>
              </div>

              {/* Brand Voice */}
              <div className="glass-morphism rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Megaphone className="h-6 w-6 mr-2 text-indigo-400" />
                  🎭 Your Brand Voice
                </h3>
                <p className="text-gray-300 mb-6">{generatedStrategy.brandVoice.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Key Characteristics</h4>
                    <ul className="space-y-2">
                      {generatedStrategy.brandVoice.characteristics.map((char, index) => (
                        <li key={index} className="text-gray-300 flex items-start">
                          <CheckIcon className="h-4 w-4 mr-2 text-green-400 mt-0.5 flex-shrink-0" />
                          {char}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-white mb-3">✅ Do</h4>
                    <ul className="space-y-2">
                      {generatedStrategy.brandVoice.doAndDonts.do.map((item, index) => (
                        <li key={index} className="text-gray-300 text-sm">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-white mb-3">❌ Don't</h4>
                    <ul className="space-y-2">
                      {generatedStrategy.brandVoice.doAndDonts.dont.map((item, index) => (
                        <li key={index} className="text-gray-300 text-sm">• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Content Pillars */}
              <div className="glass-morphism rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <Target className="h-6 w-6 mr-2 text-indigo-400" />
                  🏛️ Content Pillars
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {generatedStrategy.contentPillars.map((pillar, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-6">
                      <h4 className="font-bold text-white mb-2">{pillar.title}</h4>
                      <p className="text-gray-300 mb-4">{pillar.description}</p>
                      <div>
                        <h5 className="font-medium text-white mb-2">Topic Ideas:</h5>
                        <ul className="space-y-1">
                          {pillar.topicIdeas.map((topic, topicIndex) => (
                            <li key={topicIndex} className="text-gray-300 text-sm">• {topic}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Funnel Strategy */}
              <div className="glass-morphism rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">🚀 Funnel Strategy</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Object.entries(generatedStrategy.funnelStrategy).map(([stage, tactics]) => (
                    <div key={stage} className="bg-white/5 rounded-lg p-4">
                      <h4 className="font-bold text-white mb-3 capitalize">{stage}</h4>
                      <ul className="space-y-2">
                        {tactics.map((tactic, index) => (
                          <li key={index} className="text-gray-300 text-sm">• {tactic}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Ideas */}
              <div className="glass-morphism rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <LightBulbIcon className="h-6 w-6 mr-2 text-indigo-400" />
                  💡 Starter Content Ideas
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {generatedStrategy.contentIdeas.map((idea, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white">{idea.title}</h4>
                        <button
                          onClick={() => copyToClipboard(idea.title)}
                          className="text-gray-400 hover:text-white"
                        >
                          <DocumentDuplicateIcon className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex space-x-2 mb-3">
                        <span className="text-xs bg-indigo-600/20 text-indigo-300 px-2 py-1 rounded">
                          {idea.type}
                        </span>
                        <span className="text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded">
                          {idea.pillar}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm">{idea.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}