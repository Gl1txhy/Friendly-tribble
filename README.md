# 🧠 Smart Content Strategy Builder

A comprehensive SaaS platform that combines interactive learning with AI-powered content strategy generation. Built with React/Next.js, Node.js/Express, and MongoDB.

## ✨ Features

### 📚 5-Step Mini Course
- **Progressive Module Unlock**: Complete modules sequentially with interactive worksheets
- **Video Lessons**: Embedded video content with progress tracking
- **Brand Voice Discovery**: Define your unique brand personality
- **Content Pillars Foundation**: Identify core topics for your strategy
- **Funnel Strategy Blueprint**: Map customer journey with strategic content
- **Content Planning System**: Create sustainable content calendars
- **Launch & Optimization**: Track performance and improve strategies

### 🧠 AI-Powered Strategy Generator
- **Personalized Strategies**: Generate custom content strategies using OpenAI GPT-4
- **Form-Based Input**: Product details, target audience, goals, and tone preferences
- **Comprehensive Output**: Brand voice, content pillars, funnel strategy, and content ideas
- **Instant Results**: Real-time AI generation with professional formatting

### 📝 Interactive Workbook & Planner
- **Editable Strategy Fields**: Save and edit brand voice, pillars, goals, and KPIs
- **Drag-and-Drop Calendar**: Visual weekly content planning
- **Content Blocks**: Organize content by type and pillar
- **Idea Library**: Save, tag, and organize content ideas
- **PDF Export**: Export completed strategies (Pro+ feature)

### 💬 Caption Library
- **Pre-written Templates**: 50+ caption templates organized by:
  - Content Pillar (Educational, Industry Insights, Success Stories, Community)
  - Funnel Stage (Awareness, Interest, Consideration, Action)
  - Format (Hook, Story, CTA, Educational, Engagement)
- **Dynamic Placeholders**: Auto-populate with user's product information
- **Editable Content**: Customize templates for your brand
- **Custom Captions**: Add your own caption templates
- **Copy to Clipboard**: One-click copying for easy use

### 💳 Payment & Plans
- **Stripe Integration**: Secure one-time payments
- **Multiple Tiers**: Starter ($47), Pro ($97), Enterprise (Custom)
- **Feature Gating**: Plan-based access control
- **Payment History**: Track purchases and plan status

### 🎨 Modern UI/UX
- **Glass Morphism Design**: Beautiful, modern interface
- **Dark/Light Themes**: User preference toggle
- **Mobile Responsive**: Works perfectly on all devices
- **Smooth Animations**: Framer Motion powered interactions
- **Emoji Navigation**: Friendly, approachable UX

## 🛠 Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **React Hook Form**: Form management
- **React Hot Toast**: Notifications
- **React Player**: Video playback
- **React Beautiful DnD**: Drag and drop functionality

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **Joi**: Input validation
- **Helmet**: Security middleware
- **Rate Limiting**: API protection

### AI & Integrations
- **OpenAI GPT-4**: Strategy generation
- **Stripe**: Payment processing
- **Nodemailer**: Email notifications

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or cloud)
- OpenAI API key
- Stripe account (for payments)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/smart-content-strategy-builder.git
cd smart-content-strategy-builder
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Environment Setup**

**Server (.env):**
```bash
cp server/.env.example server/.env
```
Edit `server/.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost/smart-content-builder
JWT_SECRET=your-super-secret-jwt-key-here
OPENAI_API_KEY=your-openai-api-key-here
STRIPE_SECRET_KEY=your-stripe-secret-key
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
```

**Client (.env.local):**
```bash
cp client/.env.local.example client/.env.local
```
Edit `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

4. **Start MongoDB**
```bash
# Using MongoDB locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in server/.env
```

5. **Run the application**
```bash
# Development mode (runs both client and server)
npm run dev

# Or run separately:
npm run client  # Frontend on http://localhost:3000
npm run server  # Backend on http://localhost:5000
```

### Production Deployment

1. **Build the client**
```bash
npm run build
```

2. **Set environment variables**
- Set all production environment variables
- Update API URLs to production domains
- Configure database connection
- Set up SSL certificates

3. **Deploy**
- **Frontend**: Deploy to Vercel, Netlify, or similar
- **Backend**: Deploy to Railway, Render, or similar
- **Database**: Use MongoDB Atlas for production

## 📋 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh JWT token
- `PUT /api/auth/change-password` - Change password

### AI Endpoints
- `POST /api/ai/generate-strategy` - Generate content strategy
- `POST /api/ai/generate-content-ideas` - Generate content ideas
- `POST /api/ai/generate-captions` - Generate social media captions
- `GET /api/ai/usage` - Get AI usage statistics

### User & Content Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/content/save` - Save content ideas
- `GET /api/content/library` - Get content library

## 🎯 Usage Guide

### For End Users

1. **Sign Up**: Choose your plan and create an account
2. **Complete Course**: Work through the 5-step modules sequentially
3. **Generate Strategy**: Use the AI generator with your business details
4. **Build Workbook**: Customize and save your strategy components
5. **Use Caption Library**: Find and customize pre-written captions
6. **Plan Content**: Use the drag-and-drop calendar for scheduling
7. **Export & Implement**: Download your strategy and start creating

### For Developers

1. **User Management**: Built-in authentication with JWT
2. **Plan Features**: Automatic feature gating based on user plans
3. **AI Integration**: OpenAI API integration with error handling
4. **Payment Processing**: Stripe integration for subscriptions
5. **Data Persistence**: MongoDB with Mongoose schemas
6. **Responsive Design**: Mobile-first Tailwind CSS components

## 🔧 Configuration

### Plan Features Matrix

| Feature | Starter ($47) | Pro ($97) | Enterprise (Custom) |
|---------|---------------|-----------|---------------------|
| 5-Step Course | ✅ | ✅ | ✅ |
| AI Strategy Generator | ✅ | ✅ | ✅ |
| Basic Workbook | ✅ | ✅ | ✅ |
| Caption Library | ❌ | ✅ | ✅ |
| PDF Export | ❌ | ✅ | ✅ |
| Priority Support | ❌ | ✅ | ✅ |
| Team Collaboration | ❌ | ❌ | ✅ |
| White-label Options | ❌ | ❌ | ✅ |
| Custom Integrations | ❌ | ❌ | ✅ |

### Customization Options

- **Branding**: Update colors, logos, and copy in the codebase
- **Content**: Modify course content, video URLs, and templates
- **Pricing**: Adjust plan pricing and features in the database
- **AI Prompts**: Customize OpenAI prompts for different outputs
- **Integrations**: Add new payment providers or email services

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Contact**: [your-email@domain.com](mailto:your-email@domain.com)

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Stripe for payment processing
- Vercel for hosting platform
- The open-source community for amazing tools and libraries

---

**Built with ❤️ for content creators and marketers worldwide**
