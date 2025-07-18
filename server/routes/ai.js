const express = require('express')
const OpenAI = require('openai')
const auth = require('../middleware/auth')
const User = require('../models/User')

const router = express.Router()

// Initialize OpenAI (you'll need to set OPENAI_API_KEY in environment)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

// Generate content strategy
router.post('/generate-strategy', auth, async (req, res) => {
  try {
    const { productName, targetAudience, goals, toneOfVoice, industry, currentChallenges } = req.body

    if (!productName || !targetAudience || !goals) {
      return res.status(400).json({ message: 'Product name, target audience, and goals are required' })
    }

    // Check user's plan features
    const user = await User.findById(req.user.userId)
    const features = user.getPlanFeatures()
    
    if (!features.aiGenerator) {
      return res.status(403).json({ message: 'AI Generator not available in your plan' })
    }

    const prompt = `
    As an expert content strategist, create a comprehensive content strategy for the following business:

    Product/Service: ${productName}
    Target Audience: ${targetAudience}
    Goals: ${goals}
    Tone of Voice: ${toneOfVoice || 'Professional and engaging'}
    Industry: ${industry || 'Not specified'}
    Current Challenges: ${currentChallenges || 'Not specified'}

    Please provide a detailed strategy in the following JSON format:
    {
      "brandVoice": {
        "description": "A comprehensive brand voice description",
        "characteristics": ["5 key characteristics"],
        "doAndDonts": {
          "do": ["5 things to do"],
          "dont": ["5 things to avoid"]
        }
      },
      "contentPillars": [
        {
          "title": "Pillar name with emoji",
          "description": "Description of the pillar",
          "topicIdeas": ["5 topic ideas for this pillar"]
        }
      ],
      "funnelStrategy": {
        "awareness": ["5 awareness stage tactics"],
        "interest": ["5 interest stage tactics"],
        "consideration": ["5 consideration stage tactics"],
        "action": ["5 action stage tactics"]
      },
      "contentIdeas": [
        {
          "title": "Content idea title",
          "type": "Content type",
          "pillar": "Which pillar this belongs to",
          "description": "Brief description"
        }
      ]
    }

    Make sure the strategy is specifically tailored to the provided business information and is actionable.
    `

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert content marketing strategist. Always respond with valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const responseText = completion.choices[0].message.content
    
    try {
      const strategy = JSON.parse(responseText)
      
      // Save the generated strategy to user's profile (optional)
      user.profile.lastGeneratedStrategy = strategy
      user.profile.lastStrategyGenerated = new Date()
      await user.save()

      res.json({
        success: true,
        strategy
      })

    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      res.status(500).json({ message: 'Failed to parse AI response' })
    }

  } catch (error) {
    console.error('AI Strategy Generation Error:', error)
    
    if (error.status === 429) {
      res.status(429).json({ message: 'AI service rate limit reached. Please try again later.' })
    } else if (error.status === 401) {
      res.status(500).json({ message: 'AI service configuration error' })
    } else {
      res.status(500).json({ message: 'Failed to generate strategy' })
    }
  }
})

// Generate content ideas
router.post('/generate-content-ideas', auth, async (req, res) => {
  try {
    const { pillar, funnelStage, contentType, audience } = req.body

    if (!pillar || !funnelStage) {
      return res.status(400).json({ message: 'Content pillar and funnel stage are required' })
    }

    const user = await User.findById(req.user.userId)
    const features = user.getPlanFeatures()
    
    if (!features.aiGenerator) {
      return res.status(403).json({ message: 'AI Generator not available in your plan' })
    }

    const prompt = `
    Generate 10 specific content ideas for:
    
    Content Pillar: ${pillar}
    Funnel Stage: ${funnelStage}
    Content Type: ${contentType || 'Any'}
    Target Audience: ${audience || user.profile.targetAudience || 'General audience'}
    
    Return as JSON array with this format:
    [
      {
        "title": "Content title",
        "description": "Brief description",
        "format": "post/video/story/blog",
        "hook": "Attention-grabbing opening",
        "cta": "Call to action"
      }
    ]
    
    Make each idea specific, actionable, and engaging.
    `

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a content marketing expert. Always respond with valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1500
    })

    const responseText = completion.choices[0].message.content
    
    try {
      const contentIdeas = JSON.parse(responseText)
      res.json({
        success: true,
        contentIdeas
      })

    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      res.status(500).json({ message: 'Failed to parse AI response' })
    }

  } catch (error) {
    console.error('Content Ideas Generation Error:', error)
    res.status(500).json({ message: 'Failed to generate content ideas' })
  }
})

// Generate captions
router.post('/generate-captions', auth, async (req, res) => {
  try {
    const { topic, style, platform, audience, offerData } = req.body

    if (!topic || !style) {
      return res.status(400).json({ message: 'Topic and style are required' })
    }

    const user = await User.findById(req.user.userId)
    const features = user.getPlanFeatures()
    
    if (!features.captionLibrary) {
      return res.status(403).json({ message: 'Caption Library not available in your plan' })
    }

    const offerInfo = offerData || user.profile.offerData || {}
    
    const prompt = `
    Generate 5 engaging captions for:
    
    Topic: ${topic}
    Style: ${style}
    Platform: ${platform || 'Social media'}
    Target Audience: ${audience || user.profile.targetAudience || 'General audience'}
    ${offerInfo.productName ? `Product: ${offerInfo.productName}` : ''}
    ${offerInfo.price ? `Price: ${offerInfo.price}` : ''}
    
    Return as JSON array with this format:
    [
      {
        "caption": "Full caption text with emojis and formatting",
        "hashtags": ["relevant", "hashtags"],
        "hook": "Opening line",
        "cta": "Call to action"
      }
    ]
    
    Make captions platform-appropriate, engaging, and include relevant emojis.
    `

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a social media marketing expert. Always respond with valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const responseText = completion.choices[0].message.content
    
    try {
      const captions = JSON.parse(responseText)
      res.json({
        success: true,
        captions
      })

    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      res.status(500).json({ message: 'Failed to parse AI response' })
    }

  } catch (error) {
    console.error('Caption Generation Error:', error)
    res.status(500).json({ message: 'Failed to generate captions' })
  }
})

// Get AI usage stats
router.get('/usage', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
    
    // This would track actual API usage in a real implementation
    const usage = {
      strategyGenerations: user.profile.strategyGenerationsThisMonth || 0,
      contentIdeasGenerated: user.profile.contentIdeasThisMonth || 0,
      captionsGenerated: user.profile.captionsThisMonth || 0,
      limits: {
        strategy: user.plan === 'starter' ? 5 : user.plan === 'pro' ? 25 : 100,
        contentIdeas: user.plan === 'starter' ? 20 : user.plan === 'pro' ? 100 : 500,
        captions: user.plan === 'starter' ? 50 : user.plan === 'pro' ? 250 : 1000
      }
    }

    res.json(usage)

  } catch (error) {
    console.error('Usage stats error:', error)
    res.status(500).json({ message: 'Failed to get usage stats' })
  }
})

module.exports = router