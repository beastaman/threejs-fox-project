# Made Fox IT Solutions - Interactive Video Experience

A modern interactive video navigation system built with TypeScript and Vite, featuring mouse-responsive homepage interactions and seamless video transitions.

## 🎥 Features

- **Interactive Video Navigation**: Click on signboards in the homepage video to navigate to different sections
- **Mouse-Responsive Homepage**: Dynamic zoom effects that follow cursor movement
- **Reverse Video Transitions**: Smooth reverse video playback when returning to homepage
- **Modular Architecture**: Clean component-based structure for easy maintenance
- **TypeScript**: Full type safety and modern development experience

## 📁 Project Structure

```
threejs-video-project/
├── public/
│   ├── videos/
│   │   ├── homepage.mp4
│   │   ├── aboutpage.mp4
│   │   ├── about-reverse.mp4
│   │   ├── servicespage.mp4
│   │   └── contactpage.mp4
│   └── favicon-32x32.png
├── src/
│   ├── components/
│   │   ├── VideoManager.ts      # Handles video loading, playback, and mouse effects
│   │   ├── TransitionManager.ts # Manages smooth video transitions
│   │   ├── OverlayManager.ts    # Creates interactive click areas
│   │   └── LoadingScreen.ts     # Loading screen component
│   ├── main.ts                  # Main application entry point
│   ├── router.ts                # Navigation routing logic
│   └── styles.css               # Global styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd threejs-video-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your video files**
   Place your video files in the `public/videos/` directory:
   - `homepage.mp4` - Main homepage video
   - `aboutpage.mp4` - About page video
   - `about-reverse.mp4` - Reverse transition video
   - `servicespage.mp4` - Services page video
   - `contactpage.mp4` - Contact page video

4. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3001](http://localhost:3001) to view it in the browser.

5. **Build for production**
   ```bash
   npm run build
   ```

## 🎮 How It Works

### Homepage Interaction
- **Mouse Movement**: Move cursor left/right to dynamically zoom into different areas of the homepage video
- **Clickable Areas**: Click on signboards to navigate to About, Services, or Contact pages

### Navigation Flow
1. **Homepage** → Click signboard → **Page Video**
2. **Page Video** ends → Fox overlay appears (top-left area)
3. **Click Fox** → **Reverse Video** plays
4. **Reverse Video** ends → **Homepage** resumes (completing the circle)

### Interactive Areas
- **About Signboard**: Left side of homepage (25% from left, 50% from top)
- **Services Signboard**: Center area (42% from left, 45% from top)  
- **Contact Signboard**: Right side (65% from left, 52% from top)
- **Fox Return Area**: Top-left on page videos (15% from left, 30% from top)

## 🛠️ Components

### VideoManager
- Handles video loading and playback
- Implements mouse-responsive zoom effects
- Manages video switching and cleanup

### TransitionManager
- Orchestrates smooth transitions between videos
- Handles reverse video playback sequences
- Configures video-specific behaviors

### OverlayManager
- Creates invisible interactive overlays
- Manages click areas for navigation
- Handles overlay positioning and visibility

### LoadingScreen
- Manages loading states during video transitions
- Provides user feedback during asset loading

## 🎨 Customization

### Adjust Mouse Sensitivity
In `VideoManager.ts`, modify the zoom settings:
```typescript
const maxZoom = 1.3; // Maximum zoom level (1.0 = no zoom)
const maxTranslate = 20; // Translation offset in pixels
```

### Change Overlay Positions
In `OverlayManager.ts`, adjust the x/y coordinates:
```typescript
x: 25, // Horizontal position (0-100%)
y: 50, // Vertical position (0-100%)
width: 18, // Overlay width (0-100%)
height: 25 // Overlay height (0-100%)
```

### Modify Transition Timing
In `TransitionManager.ts`, adjust delays:
```typescript
await this.delay(200); // Pause between transitions (milliseconds)
```

## 🚀 Deployment

### Vercel Deployment
```bash
npm run build
vercel --prod
```

### Manual Deployment
1. Build the project: `npm run build`
2. Upload the `dist/` folder contents to your web server
3. Ensure video files are accessible in the `/videos/` path

### Environment Configuration
- **Development**: Runs on `http://localhost:3001`
- **Production**: Optimized build with asset compression
- **Base Path**: Configured for root deployment (`./`)

## 📱 Browser Support

- Modern browsers with ES2020 support
- Chrome 80+
- Firefox 72+
- Safari 13+
- Edge 80+

## 🔧 Development

### Scripts
- `npm run dev` - Start development server (port 3001)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Key Technologies
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **HTML5 Video** - Native video playback
- **CSS3 Transforms** - Hardware-accelerated animations
- **Google Fonts** - Syncopate & Raleway typography

### Font Integration
The project uses Google Fonts for enhanced typography:
- **Syncopate** (700) - Display headings
- **Raleway** (300, 400, 600) - Body text and UI elements

## 🐛 Troubleshooting

### Common Issues

**Video not loading:**
- Ensure video files are in `public/videos/` directory
- Check video file formats (MP4 recommended)
- Verify file paths in console

**Mouse effects not working:**
- Check if mouse tracking is enabled for homepage
- Verify video element has proper CSS transforms

**Build errors:**
- Run `npm run build` to check TypeScript errors
- Ensure all imports are correctly typed

## 📦 Dependencies

### Production
- Modern browser APIs (no external runtime dependencies)

### Development
- TypeScript
- Vite
- ESLint (optional)

## 📄 License

This project is licensed under the MIT License.

---

**Made Fox IT Solutions** - Creating immersive digital experiences with cutting-edge web technologies.

For support or inquiries, please contact