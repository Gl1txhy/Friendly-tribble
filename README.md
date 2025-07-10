# 🎉 City Activities App

Discover amazing events and activities in your city! This modern React application helps you find fun activities, search different cities and states, filter for free events, view top events, and share your expertise about local spots.

## ✨ Features

- **🔍 City & State Search**: Find activities in any city or state
- **🆓 Free Events Filter**: Discover amazing free activities in your area
- **⭐ Top Events**: See the most popular events and activities
- **🗺️ Interactive Map**: View activity locations with Google Maps integration
- **💬 Local Expertise**: Share and discover insider tips from locals
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🎨 Modern UI**: Beautiful, intuitive interface with smooth animations

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd city-activities-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Google Maps API key:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000` to see the app in action!

## 🗺️ Google Maps Setup

To get the full map functionality:

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Maps JavaScript API
4. Create an API key and restrict it to your domain
5. Add the API key to your `.env` file

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Main header component
│   ├── SearchForm.tsx  # City/state search form
│   ├── FilterBar.tsx   # Category and type filters
│   ├── ActivityCard.tsx# Individual activity display
│   └── MapComponent.tsx# Google Maps integration
├── data/               # Mock data and constants
│   └── mockData.ts     # Sample activities and expertise
├── types/              # TypeScript type definitions
│   └── index.ts        # App-wide type definitions
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## 🎯 Key Features Explained

### Search & Filtering
- **City Search**: Type any city name to find local activities
- **State Filter**: Select specific states or browse all
- **Category Filters**: Music, Food, Art, Fitness, Technology, Community, Sports
- **Event Types**: Toggle between free events, paid events, and top-rated activities

### Local Expertise Sharing
- **View Expertise**: See tips and advice from locals who know the area
- **Share Knowledge**: Add your own expertise about venues and events
- **Rating System**: Rate activities and see community ratings

### Interactive Map
- **Visual Activity Locations**: See all activities plotted on an interactive map
- **Color-Coded Markers**: Different colors for free, paid, and top events
- **Quick View**: Preview activities directly from the map interface

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding New Categories
Edit `src/data/mockData.ts` and add new categories to the `categories` array.

### Styling
The app uses CSS custom properties for easy theming. Main styles are in `src/index.css`.

### Adding Real Data
Replace the mock data in `src/data/mockData.ts` with real API calls to your backend service.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Platforms
- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for automatic deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📱 Mobile Experience

The app is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Optimized layouts for small screens
- Fast loading and smooth scrolling
- Location-aware features (when permissions granted)

## 🔧 Technical Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: CSS3 with modern features (Grid, Flexbox, CSS Variables)
- **Icons**: Lucide React for beautiful, consistent icons
- **Maps**: Google Maps JavaScript API integration
- **Date Handling**: date-fns for reliable date formatting
- **Routing**: React Router for navigation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern event discovery platforms
- Icons provided by [Lucide](https://lucide.dev/)
- Map functionality powered by Google Maps
- Community-driven approach inspired by local discovery apps

---

Made with ❤️ for discovering amazing local activities!
