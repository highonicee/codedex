# Welcome to Codédex - Interactive Ocean Hero

A polished, interactive hero component featuring an ocean scene with floating islands representing different learning paths in coding. Built with React, Tailwind CSS, and Framer Motion.

## 🌊 Features

✨ **Interactive Elements**
- Splash screen with "Enter the Ocean" CTA
- 5 clickable floating islands with unique themes
- **Interactive course stars** - clickable hotspots in the sky linking to real Codédex courses
- Course info popovers with direct links to course pages
- Smooth animations and hover effects
- Modal dialogs for island details
- Fully keyboard accessible

🎨 **Visual Design**
- Neon sunset gradient palette (purple, pink, cyan, orange)
- Animated parallax wave layers
- Glowing sun with pulsing effect
- Floating code particles
- Responsive design (mobile, tablet, desktop)

♿ **Accessibility**
- Keyboard navigation support
- Focus indicators on all interactive elements
- ARIA labels and roles
- Optional motion reduction mode
- ESC key to close modals

## 📁 Project Structure

```
src/
├── components/
│   ├── WelcomeToCodedex.tsx    # Main component with splash screen
│   ├── OceanWorld.tsx           # Ocean scene with islands & stars
│   ├── Island.tsx               # Individual island component
│   ├── IslandModal.tsx          # Modal for island details
│   ├── StarsLayer.tsx           # Interactive course stars layer
│   └── CoursePopover.tsx        # Course info popover component
├── data/
│   └── courseStars.json         # Course star mappings (12 courses)
├── types/
│   └── islands.ts               # Island data structure & configuration
├── assets/
│   ├── ocean-sunset-bg.jpg      # Main background (1920x1080)
│   ├── banner-1600x400.jpg      # Wide banner export
│   └── banner-800x200.jpg       # Standard banner export
├── pages/
│   └── Index.tsx                # Entry point
└── index.css                    # Design system variables
```

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to see the hero in action.

### Integration

To use the component in your project:

```tsx
import { WelcomeToCodedex } from "@/components/WelcomeToCodedex";

function App() {
  const handleNavigate = (route: string) => {
    // Your navigation logic here
    console.log(`Navigate to: ${route}`);
  };

  return (
    <WelcomeToCodedex 
      onNavigate={handleNavigate}
      reduceMotion={false}
      skipSplash={false}
    />
  );
}
```

### Props

**WelcomeToCodedex**
- `onNavigate?: (route: string) => void` - Callback for island navigation
- `reduceMotion?: boolean` - Disable animations for accessibility (default: false)
- `skipSplash?: boolean` - Skip splash screen and show ocean directly (default: false)

## 🎨 Customization

### Adding New Course Stars

Edit `src/data/courseStars.json` to add or modify course stars:

```json
{
  "id": "new-course",
  "courseId": "new-course",
  "title": "New Course Title",
  "shortName": "Short",
  "description": "Brief course description that appears in the popover.",
  "icon": "🎓",
  "url": "https://www.codedex.io/new-course",
  "level": "BEGINNER",
  "xPct": 50,
  "yPct": 15,
  "size": "medium",
  "brightness": 0.85,
  "related": ["related-course-id"]
}
```

**Star Properties:**
- `xPct` / `yPct`: Position as percentage (0-100)
- `size`: "small" (3px), "medium" (5px), or "large" (7px)
- `brightness`: Opacity/glow intensity (0.0-1.0)
- `related`: Array of related course IDs for future features

**Updating Course URLs:**

Course data was fetched from https://www.codedex.io/courses. If URLs change:

1. Visit https://www.codedex.io/courses to see all available courses
2. Update the `url` field in `src/data/courseStars.json`
3. Verify the course slug format: `https://www.codedex.io/{course-slug}`

### Adding New Islands

Edit `src/types/islands.ts`:

```typescript
{
  id: "my-new-island",
  label: "My Island",
  emoji: "🏝️",
  left: "60%",           // Horizontal position
  bottom: "20%",         // Vertical position
  width: "150px",        // Island size
  height: "110px",
  colorFrom: "from-island-blue",
  colorTo: "to-island-green",
  description: "Learn something amazing here!",
  route: "/learn/my-topic",
  animationDelay: 0.5,   // Stagger animation (seconds)
}
```

### Customizing Colors

All colors are defined in `src/index.css` using CSS variables:

```css
:root {
  /* Ocean colors */
  --ocean-deep: 220 70% 15%;
  --ocean-mid: 210 80% 35%;
  --ocean-light: 200 90% 55%;
  
  /* Sunset colors */
  --sunset-purple: 270 80% 30%;
  --sunset-pink: 320 90% 50%;
  --sunset-orange: 30 100% 60%;
  --sunset-cyan: 180 100% 50%;
  
  /* Island gradient colors */
  --island-blue: 200 80% 45%;
  --island-green: 150 70% 45%;
  /* Add more... */
}
```

### Adjusting Animations

Animations are defined in `tailwind.config.ts`:

```typescript
animation: {
  "float": "float 6s ease-in-out infinite",      // Island floating
  "float-slow": "float-slow 8s ease-in-out infinite",
  "pulse-glow": "pulse-glow 3s ease-in-out infinite",  // Sun glow
  "wave": "wave 20s linear infinite",            // Ocean waves
}
```

## 🖼️ Exporting Banners

Ready-to-use banner images are included in `src/assets/`:
- `banner-800x200.jpg` - Standard web banner
- `banner-1600x400.jpg` - High-resolution banner

### Creating Custom Exports

To create custom banner exports from the live component:

**Option 1: Screenshot Tool (Manual)**
1. Open the app in your browser
2. Use browser dev tools to set viewport to desired size
3. Take screenshot (or use browser extension)

**Option 2: Automated with Puppeteer**

```bash
npm install --save-dev puppeteer
```

Create `export-banner.js`:

```javascript
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set viewport for banner size
  await page.setViewport({ width: 1600, height: 400 });
  
  // Navigate to your local or deployed app
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle0' });
  
  // Wait for animations to settle
  await page.waitForTimeout(3000);
  
  // Take screenshot
  await page.screenshot({ 
    path: 'banner-custom.png',
    fullPage: false 
  });
  
  await browser.close();
})();
```

Run: `node export-banner.js`

## 🧪 Testing

### Manual Testing Checklist

- [ ] Splash screen appears and animations play
- [ ] "Enter the Ocean" button works
- [ ] All 5 islands are visible and positioned correctly
- [ ] **Course stars are visible in the sky area**
- [ ] **Clicking a star opens course popover**
- [ ] **"Start Learning" button opens course in new tab**
- [ ] **Stars have hover tooltips showing course name**
- [ ] **Stars are keyboard accessible (Tab + Enter)**
- [ ] Islands float smoothly (if motion not reduced)
- [ ] Clicking island opens modal with correct content
- [ ] Modal can be closed with X button, backdrop click, or ESC key
- [ ] "Start Learning" button triggers navigation callback
- [ ] Sun glows and pulses
- [ ] Waves animate horizontally
- [ ] Hover effects work on islands (tooltip appears)
- [ ] Keyboard navigation works (Tab through islands, Enter to activate)
- [ ] Responsive design works on mobile (320px+), tablet, desktop
- [ ] `reduceMotion={true}` disables animations

### Browser Testing

Tested on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

## ⚡ Performance

- All images are optimized JPGs
- Animations use CSS transforms (GPU accelerated)
- Framer Motion animations are optimized for 60fps
- Code splitting ready with React.lazy if needed

## 📊 Analytics Integration

The component includes multiple callback props for tracking user interactions:

### Island Navigation
```tsx
<WelcomeToCodedex 
  onNavigate={(route) => {
    analytics.track('island_clicked', { route });
  }}
/>
```

### Course Star Interactions

The `StarsLayer` component logs all course interactions. To add your analytics:

1. Open `src/components/StarsLayer.tsx`
2. Find the `handleStartLearning` function
3. Replace the TODO comment with your analytics call:

```typescript
// Example integration:
analytics.track('course_started', { 
  courseId, 
  url,
  source: 'star_click',
  timestamp: Date.now()
});
```

**Default Console Logging:**
All star clicks and course starts are logged to console:
- `console.info('startLearning', { courseId, url, timestamp })`
- Star click callbacks via `onStarClick` prop

**Available Callbacks:**
- `onNavigate(route)` - Island navigation
- `onStartLearning(courseId, url)` - Course CTA clicked
- `onStarClick(courseId)` - Star clicked

## 📝 Known Limitations & Polish Suggestions

While the component is fully functional, here are areas for manual enhancement:

### Art & Illustrations

**Current**: Uses emoji icons (🏖️, 🌲, ⛰️, etc.) for islands
**Enhancement**: Replace with custom SVG illustrations for each island
- Create detailed island shapes (terrain, trees, buildings)
- Add more thematic details (waves splashing, birds, clouds)
- Consider commissioning custom artwork for a unique look

**How to replace**:
1. Create/obtain SVG files for each island
2. Place in `src/assets/islands/`
3. Update `Island.tsx` to render SVG instead of emoji:
   ```tsx
   import SyntaxShoreIcon from "@/assets/islands/syntax-shore.svg";
   // ...
   <img src={SyntaxShoreIcon} alt="" className="w-full h-full" />
   ```

### Inter-Island Connections

**Current**: Placeholder comment in `Island.tsx`
**Enhancement**: Add glowing data streams between related islands
- Example: Framework Forest → Algorithm Apex could show code flowing
- Use SVG paths with animated dashed lines
- Add glow effects using CSS filters

**Implementation suggestion**:
```tsx
// In OceanWorld.tsx, add after islands:
<svg className="absolute inset-0 pointer-events-none">
  <defs>
    <linearGradient id="stream-gradient">
      <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
      <stop offset="50%" stopColor="var(--primary)" stopOpacity="1" />
      <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
    </linearGradient>
  </defs>
  <motion.line
    x1="22%" y1="22%" x2="45%" y2="18%"
    stroke="url(#stream-gradient)"
    strokeWidth="2"
    strokeDasharray="10,5"
    animate={{ strokeDashoffset: [0, -100] }}
    transition={{ duration: 3, repeat: Infinity }}
  />
</svg>
```

### Background Variations

**Current**: Single static background image
**Enhancement**: Add time-of-day variations
- Dawn, day, sunset, night versions
- Switch based on user's local time or preferences
- Smooth transitions between themes

### Sound Effects (Optional)

Consider adding ambient audio:
- Ocean waves (looping)
- Island click sound
- Splash screen music
- Hover chimes

Use Web Audio API or Howler.js library.

### Advanced Animations

**Framer Motion Refinements**:
- Add spring physics to island clicks (more bounce)
- Staggered entrance for islands (currently simple delay)
- Path animations for data streams
- Particle system for "code rain" effect






## 📄 License

This project is built with Lovable and uses the following open-source libraries:
- React (MIT)
- Tailwind CSS (MIT)
- Framer Motion (MIT)
- Lucide React (ISC)

## 🙋 Support

For issues, questions, or feature requests:
- Check existing documentation in this README
- Review inline code comments
- Open an issue in the repository

---

Built with ❤️ by Ritika 