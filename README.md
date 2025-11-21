# Project Y — Home Showcase

Single‑page real‑estate showcase with an interactive floorplan as the primary navigation. Clicking a room loads its name, description, and photos inline below the plan. Includes an editor (/editor) to manage floorplan hotspots backed by a lightweight Express JSON API.

![Home Showcase Demo](https://img.shields.io/badge/Demo-Live-brightgreen) ![React](https://img.shields.io/badge/React-18.3.1-blue) ![Three.js](https://img.shields.io/badge/Three.js-0.169.0-orange) ![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

### 🗺️ Interactive Floorplan
- **SVG navigation** with clickable rooms
- **Inline room details** rendered directly below the plan
- **Room labels and sizes** for quick orientation
- **Responsive design** across mobile, tablet, and desktop

### 🎮 Optional 3D Room Exploration
- **Three.js modal** is available for demos, but not required for the task
- **Orbit/zoom/pan** controls with clean resource cleanup

### 📱 Modern User Experience
- **Responsive design** optimized for mobile, tablet, and desktop
- **Performance optimized** with lazy loading and image compression
- **Accessibility features** including keyboard navigation and screen reader support
- **Progressive enhancement** with graceful fallbacks

### 🚀 Performance Features
- **Lazy image loading** via Intersection Observer
- **Aspect‑ratio preservation** in galleries and lightboxes
- **Bundle splitting** for vendor and Three.js chunks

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

4. **Start the annotation API server** (for hotspots)
   In a second terminal:
   ```bash
   npm run server
   ```

5. **Open your browser**
   - App: `http://localhost:3000` (LAN enabled)
   - API: `http://localhost:4000`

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
├── public/assets/                # House & floorplan images
├── src/
│   ├── components/
│   │   ├── HouseHeader.jsx       # Hero title + CTAs
│   │   ├── SummaryRow.jsx        # Price/specs + address link
│   │   ├── FloorPlan.jsx         # Interactive floorplan (inline details)
│   │   ├── RoomDetails.jsx       # Inline room details block
│   │   ├── FloorPlanAnnotated.jsx# Demo overlay from editor hotspots
│   │   ├── FloorplanEditor.jsx   # Annotorious hotspot editor (/editor)
│   │   ├── ImageLightbox.jsx     # Fullscreen image viewer
│   │   └── LoadingSpinner.jsx    # Generic loader
│   ├── data/
│   │   ├── houseData.js          # House + rooms data (SVG coords)
│   │   └── floorplanAnnotations.json  # Default hotspots fallback
│   ├── utils/performance.js      # Misc perf helpers
│   ├── App.jsx, main.jsx, index.css
├── server/index.js               # Express API for annotations
├── server-data/annotations.json  # Current hotspots (created at runtime)
├── README.md, TECHNICAL_SPECIFICATIONS.md
├── vite.config.js, eslint.config.js, tailwind.config.js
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

## 📊 Hotspot Editor & API

- Editor route: `/editor`
- Endpoints:
  - `GET /api/annotations` → read current hotspots (or fallback)
  - `POST /api/annotations` → write hotspots array
  - `POST /api/annotations/reset` → restore defaults
  - `POST /api/annotations/clear` → empty list
- Persistence: `server-data/annotations.json` (created on first write)
- Fallback: `src/data/floorplanAnnotations.json`

## 📊 Performance Optimization

### Image Optimization
- **Lazy Loading**: Images load only when visible
- **Aspect‑ratio**: `object-contain` and responsive container heights

### 3D Performance
- **Adaptive Quality**: Rendering quality adjusts based on device capabilities
- **Memory Management**: Automatic cleanup of 3D objects
- **Level of Detail**: Optimized rendering based on camera distance

### Bundle Optimization
- **Code Splitting**: Dynamic imports for 3D components
- **Tree Shaking**: Unused code elimination
- **Asset Optimization**: Compressed and optimized assets

## 🧪 Quality

- Lint: `npm run lint`
- Suggested: add unit tests for selector scaling and editor formatter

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
- Ensure assets exist in `public/assets`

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