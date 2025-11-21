# 🏠 3D Home Showcase Application

A modern, interactive web application that provides an immersive digital experience for showcasing residential properties. Built with React, Three.js, and cutting-edge web technologies to deliver stunning 3D visualizations and intuitive navigation.

![Home Showcase Demo](https://img.shields.io/badge/Demo-Live-brightgreen) ![React](https://img.shields.io/badge/React-18.3.1-blue) ![Three.js](https://img.shields.io/badge/Three.js-0.169.0-orange) ![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

### 🗺️ Interactive Floorplan
- **SVG-based navigation** with clickable room areas
- **Real-time hover effects** and visual feedback
- **Room size indicators** and labels
- **Responsive design** that adapts to all screen sizes

### 🎮 3D Room Exploration
- **Immersive 3D environments** powered by Three.js
- **Interactive camera controls** (orbit, zoom, pan)
- **High-quality image displays** within 3D space
- **Smooth animations** and transitions

### 📱 Modern User Experience
- **Responsive design** optimized for mobile, tablet, and desktop
- **Performance optimized** with lazy loading and image compression
- **Accessibility features** including keyboard navigation and screen reader support
- **Progressive enhancement** with graceful fallbacks

### 🚀 Performance Features
- **Lazy image loading** with intersection observer
- **3D memory management** and automatic cleanup
- **Adaptive quality** based on device capabilities
- **Optimized bundle size** with code splitting

## 🛠️ Technology Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Frontend** | React | 18.3.1 | UI Framework |
| **3D Graphics** | Three.js | 0.169.0 | 3D Rendering |
| **3D React** | React Three Fiber | 8.17.10 | React Three.js Integration |
| **3D Helpers** | React Three Drei | 9.114.3 | 3D Utilities & Components |
| **Styling** | Tailwind CSS | 3.4.14 | Utility-First CSS |
| **Animation** | Framer Motion | 11.11.17 | Animation Library |
| **Icons** | Lucide React | 0.454.0 | Icon Library |
| **Build Tool** | Vite | 5.4.21 | Fast Build Tool |

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher) or **yarn**
- A modern web browser with WebGL support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-y
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

## 📁 Project Structure

```
project-y/
├── 📁 assets/                    # Image assets and media files
│   ├── 824_2160.jpg             # Room photographs
│   ├── 825_2160.jpg
│   └── ...
├── 📁 src/
│   ├── 📁 components/            # React components
│   │   ├── HouseHeader.jsx       # Property overview component
│   │   ├── FloorPlan.jsx         # Interactive floorplan
│   │   ├── RoomDetails.jsx       # Room information display
│   │   ├── Room3DModal.jsx       # 3D room visualization
│   │   ├── LazyImage.jsx         # Performance-optimized images
│   │   └── LoadingSpinner.jsx    # Loading state component
│   ├── 📁 data/
│   │   └── houseData.js          # Property and room data
│   ├── 📁 hooks/
│   │   └── useImagePreloader.js  # Custom image preloading hook
│   ├── 📁 utils/
│   │   └── performance.js        # Performance optimization utilities
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles
├── 📄 index.html                 # HTML template
├── 📄 package.json               # Dependencies and scripts
├── 📄 vite.config.js             # Vite configuration
├── 📄 tailwind.config.js         # Tailwind CSS configuration
├── 📄 README.md                  # This file
└── 📄 TECHNICAL_SPECIFICATIONS.md # Detailed technical documentation
```

## 🎯 Usage Guide

### Navigation
1. **Explore the Property**: Start by viewing the property overview and specifications
2. **Interactive Floorplan**: Click on any room in the floorplan to view details
3. **Room Details**: Browse through room photos and features
4. **3D Experience**: Click "View in 3D" to enter immersive mode
5. **3D Controls**: 
   - **Drag** to rotate the camera
   - **Scroll** to zoom in/out
   - **Click** images to cycle through room photos

### Keyboard Shortcuts
- `Esc` - Close modals and return to main view
- `Arrow Keys` - Navigate through image galleries
- `Space` - Toggle 3D info panel
- `R` - Reset 3D camera position

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory for custom configuration:

```env
# Development server port
VITE_PORT=3000

# Asset base URL (for production)
VITE_ASSET_BASE_URL=/assets/

# Performance monitoring (optional)
VITE_ENABLE_PERFORMANCE_MONITORING=true
```

### Customizing Data
Edit `src/data/houseData.js` to customize property information:

```javascript
export const houseData = {
  id: "luxury-villa-001",
  title: "Your Property Title",
  address: "Property Address",
  price: "$XXX,XXX",
  // ... additional configuration
};
```

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. Customize the design by:

1. **Modifying Tailwind Config**: Edit `tailwind.config.js` for theme customization
2. **Custom CSS**: Add custom styles in `src/index.css`
3. **Component Styles**: Update individual component styling

### 3D Scene Customization
Modify 3D scenes in `src/components/Room3DModal.jsx`:

```javascript
// Customize camera settings
camera={{ 
  position: [0, 2, 5], 
  fov: 50 
}}

// Adjust lighting
<ambientLight intensity={0.6} />
<directionalLight position={[10, 10, 5]} intensity={1} />
```

## 📊 Performance Optimization

### Image Optimization
- **Lazy Loading**: Images load only when visible
- **Progressive Enhancement**: Low-quality placeholders with high-quality loading
- **Format Support**: WebP with JPEG fallbacks

### 3D Performance
- **Adaptive Quality**: Rendering quality adjusts based on device capabilities
- **Memory Management**: Automatic cleanup of 3D objects
- **Level of Detail**: Optimized rendering based on camera distance

### Bundle Optimization
- **Code Splitting**: Dynamic imports for 3D components
- **Tree Shaking**: Unused code elimination
- **Asset Optimization**: Compressed and optimized assets

## 🧪 Testing

### Running Tests
```bash
# Run unit tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Browser Testing
The application is tested on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🚀 Deployment

### Static Hosting
The application can be deployed to any static hosting service:

```bash
# Build for production
npm run build

# Deploy the 'dist' folder to your hosting service
```

### Recommended Hosting Platforms
- **Vercel**: Zero-config deployment with automatic optimizations
- **Netlify**: Easy deployment with form handling and edge functions
- **GitHub Pages**: Free hosting for open-source projects
- **AWS S3 + CloudFront**: Scalable hosting with CDN

### Deployment Checklist
- [ ] Build the application (`npm run build`)
- [ ] Test the production build locally (`npm run preview`)
- [ ] Configure environment variables for production
- [ ] Set up HTTPS (required for WebGL features)
- [ ] Configure CDN for asset delivery
- [ ] Set up monitoring and analytics

## 🔍 Troubleshooting

### Common Issues

**3D scenes not loading**
- Ensure WebGL is supported and enabled in your browser
- Check browser console for WebGL-related errors
- Try disabling browser extensions that might interfere with WebGL

**Images not displaying**
- Verify image paths in `src/data/houseData.js`
- Check that image files exist in the `assets` directory
- Ensure proper file permissions for image assets

**Performance issues**
- Reduce image quality for mobile devices
- Disable advanced 3D features on low-end devices
- Check browser developer tools for performance bottlenecks

**Build errors**
- Clear node_modules and reinstall dependencies
- Ensure Node.js version compatibility (18.0+)
- Check for conflicting global packages

### Getting Help
- 📖 Check the [Technical Specifications](./TECHNICAL_SPECIFICATIONS.md)
- 🐛 Report issues in the project repository
- 💬 Join our community discussions
- 📧 Contact the development team

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style and conventions
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Three.js Community** for the amazing 3D graphics library
- **React Team** for the excellent frontend framework
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **Open Source Community** for inspiration and tools

---

**Built with ❤️ for modern web experiences**

*For detailed technical information, please refer to the [Technical Specifications](./TECHNICAL_SPECIFICATIONS.md) document.*