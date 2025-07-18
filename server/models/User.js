const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  plan: {
    type: String,
    enum: ['starter', 'pro', 'enterprise'],
    default: 'starter'
  },
  planStatus: {
    type: String,
    enum: ['active', 'inactive', 'cancelled'],
    default: 'active'
  },
  stripeCustomerId: {
    type: String,
    sparse: true
  },
  paymentHistory: [{
    date: Date,
    amount: Number,
    plan: String,
    stripePaymentId: String
  }],
  profile: {
    brandVoice: String,
    contentPillars: [String],
    targetAudience: String,
    goals: [String],
    kpis: [String],
    offerData: {
      productName: String,
      price: String,
      benefit: String,
      urgency: String,
      testimonial: String
    }
  },
  progress: {
    courseModules: [{
      moduleId: Number,
      completed: Boolean,
      completedAt: Date,
      worksheetAnswer: String
    }],
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'dark'
    },
    notifications: {
      email: { type: Boolean, default: true },
      marketing: { type: Boolean, default: false }
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  
  try {
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error)
  }
})

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

// Update progress method
userSchema.methods.updateProgress = function() {
  const completedModules = this.progress.courseModules.filter(module => module.completed).length
  const totalModules = 5 // Total number of course modules
  this.progress.overallProgress = Math.round((completedModules / totalModules) * 100)
  return this.save()
}

// Get plan features method
userSchema.methods.getPlanFeatures = function() {
  const features = {
    starter: {
      course: true,
      aiGenerator: true,
      basicWorkbook: true,
      captionLibrary: false,
      pdfExport: false,
      prioritySupport: false
    },
    pro: {
      course: true,
      aiGenerator: true,
      basicWorkbook: true,
      captionLibrary: true,
      pdfExport: true,
      prioritySupport: true
    },
    enterprise: {
      course: true,
      aiGenerator: true,
      basicWorkbook: true,
      captionLibrary: true,
      pdfExport: true,
      prioritySupport: true,
      teamCollaboration: true,
      whiteLabel: true,
      customIntegrations: true
    }
  }
  
  return features[this.plan] || features.starter
}

// Convert to JSON with filtered sensitive data
userSchema.methods.toJSON = function() {
  const user = this.toObject()
  delete user.password
  return user
}

module.exports = mongoose.model('User', userSchema)