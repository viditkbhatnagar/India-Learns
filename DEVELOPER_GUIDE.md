# India Learns - Developer Implementation Guide

## 🎯 Quick Start

This guide provides everything needed to implement the India Learns website.

---

## 📂 Complete File Structure

```
india-learns/
├── package.json
├── vite.config.ts
├── postcss.config.mjs
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       ├── AdaptedHeroSection.tsx
│   │       ├── CareerEngine.tsx
│   │       ├── PremiumLogoSection.tsx
│   │       ├── PremiumCardsSection.tsx
│   │       ├── RoadmapTimeline.tsx
│   │       ├── ThreePanelMomentum.tsx
│   │       ├── MathematicsOfAmbition.tsx
│   │       ├── ProofInOutcomes.tsx
│   │       ├── PremiumFAQ.tsx
│   │       ├── CTASection.tsx
│   │       ├── Footer.tsx
│   │       ├── figma/
│   │       │   └── ImageWithFallback.tsx
│   │       └── ui/
│   │           ├── accordion.tsx
│   │           ├── button.tsx
│   │           ├── card.tsx
│   │           └── [other shadcn/ui components]
│   ├── imports/
│   │   ├── svg-a1hw7vfz7c.ts
│   │   └── svg-wfbb542j6d.ts
│   └── styles/
│       ├── index.css
│       ├── fonts.css
│       ├── tailwind.css
│       └── theme.css
└── [other config files]
```

---

## 🚀 Installation Steps

### 1. Initialize Project

```bash
# Create new project directory
mkdir india-learns
cd india-learns

# Initialize with npm
npm init -y
```

### 2. Install Dependencies

Copy the `package.json` from the export and run:

```bash
npm install
```

### 3. Setup Configuration Files

Create the following files with the provided content:

- `vite.config.ts`
- `postcss.config.mjs`
- `tsconfig.json` (standard React TypeScript config)

### 4. Create Directory Structure

```bash
mkdir -p src/app/components/ui
mkdir -p src/app/components/figma
mkdir -p src/imports
mkdir -p src/styles
```

### 5. Copy All Files

Copy all component files, styles, and configuration from the source.

---

## 📋 Critical Components to Extract

### Main Components (Priority Order):

1. **AdaptedHeroSection.tsx** (Hero section with navbar)
2. **RoadmapTimeline.tsx** (Premium timeline with animations)
3. **ProofInOutcomes.tsx** (Visual statement section)
4. **MathematicsOfAmbition.tsx** (Stats section)
5. **PremiumFAQ.tsx** (FAQ section)
6. **CTASection.tsx** (Call to action)
7. **Footer.tsx** (Footer)
8. **CareerEngine.tsx** (Career outcomes)
9. **PremiumLogoSection.tsx** (Partner logos)
10. **PremiumCardsSection.tsx** (Feature cards)
11. **ThreePanelMomentum.tsx** (Three panel section)

### UI Components:
All files in `/src/app/components/ui/` are from shadcn/ui library.

---

## 🎨 Asset Requirements

### Images
The project uses Figma assets with the `figma:asset/` import scheme. You'll need to:

1. Export all images from Figma
2. Replace `figma:asset/` imports with actual image paths
3. Place images in `/public/images/` or similar

Example transformation:
```typescript
// Before
import img from 'figma:asset/abc123.png'

// After
import img from '/images/hero-woman.png'
```

### SVG Files
Located in `/src/imports/`:
- `svg-a1hw7vfz7c.ts`
- `svg-wfbb542j6d.ts`

---

## 🔧 Configuration Details

### TypeScript Configuration (tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

---

## 🎯 Component Implementation Order

### Phase 1: Foundation
1. Setup project structure
2. Install all dependencies
3. Configure Vite and TypeScript
4. Setup styles (fonts.css, tailwind.css, theme.css)

### Phase 2: Core Components
1. App.tsx (main application)
2. Footer.tsx
3. All UI components from shadcn/ui

### Phase 3: Sections (Top to Bottom)
1. AdaptedHeroSection
2. CareerEngine
3. PremiumLogoSection
4. PremiumCardsSection
5. RoadmapTimeline
6. ThreePanelMomentum
7. MathematicsOfAmbition
8. ProofInOutcomes
9. PremiumFAQ
10. CTASection

---

## 🎨 Design System Reference

### Colors
```css
--carrot: #EF8F00;           /* Primary Orange */
--royal-blue: #0038BC;       /* Primary Blue */
--light-gray: #EEEEEE;       /* Platinum */
--deep-blue: #0E2A47;        /* Section Headings */
--neutral-dark: #2C3A4B;     /* Body Text */
```

### Typography
```css
--font-serif: 'Playfair Display', serif;
--font-sans: 'Inter', sans-serif;
```

### Spacing
- Uses Tailwind's default spacing scale
- Custom large spacings for premium feel (py-32, py-40, py-48)

### Animations
- All animations use `motion/react` (Framer Motion)
- Scroll-based animations with `useScroll` and `useTransform`
- Staggered entrance animations with delays

---

## 🔍 Key Features to Implement

### 1. RoadmapTimeline Section
**Special Features:**
- Pure white cards (#FFFFFF) on blue background (#2563EB)
- Dramatic shadows and spacing
- 7 layers of animated background:
  - Scan lines
  - Floating particles
  - Radial light beams
  - Gradient orbs
  - Geometric patterns
  - Diagonal lines
  - Constellations

### 2. ProofInOutcomes (Visual Statement)
**Special Features:**
- 3 image cards with gradient overlays
- Card 3 has lighter blue overlay: `rgba(37, 99, 235, 0.82)` → `rgba(59, 130, 246, 0.72)`
- Hover animations and transitions

### 3. Navigation Bar
**Special Features:**
- Glass morphism effect
- Floating with blur backdrop
- Animated glow borders
- Premium WhatsApp CTA with pulse animation

---

## 📊 Performance Optimization

### Image Optimization
```typescript
// Use appropriate image formats
- Hero images: WebP with JPG fallback
- Icons: SVG
- Logos: SVG or PNG with transparency
```

### Code Splitting
```typescript
// Lazy load heavy components
const RoadmapTimeline = lazy(() => import('./components/RoadmapTimeline'))
```

### Animation Performance
- All animations use CSS transforms (translate, scale, rotate)
- GPU-accelerated properties only
- `will-change` used sparingly

---

## 🧪 Testing Checklist

- [ ] All sections render correctly
- [ ] Animations work smoothly (60fps)
- [ ] Responsive on mobile, tablet, desktop
- [ ] All images load correctly
- [ ] Smooth scrolling works
- [ ] All CTAs are clickable
- [ ] FAQ accordions expand/collapse
- [ ] Hover effects work on all interactive elements
- [ ] No console errors
- [ ] Build completes successfully

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Output Directory
The build outputs to `/dist` directory.

### Deployment Platforms
Recommended:
- Vercel (automatic Vite support)
- Netlify
- Cloudflare Pages

### Environment Variables
None required for current implementation.

---

## 📞 Developer Notes

### Important Implementation Details:

1. **Motion Library:** Uses `motion/react`, NOT `framer-motion`
   ```typescript
   import { motion } from 'motion/react'
   ```

2. **Tailwind CSS v4:** Uses new syntax
   ```css
   @import 'tailwindcss' source(none);
   ```

3. **Path Aliases:** Uses `@/` for imports
   ```typescript
   import { Component } from '@/app/components/Component'
   ```

4. **Asset Imports:** 
   - Figma assets need to be replaced with actual files
   - SVG imports are TypeScript files, not .svg files

5. **Premium Effects:**
   - Heavy use of backdrop-filter
   - Multiple layered gradients
   - Complex box-shadows

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires support for:
  - CSS backdrop-filter
  - CSS Grid
  - CSS Custom Properties
  - ES6+ JavaScript

---

## 🎓 Additional Resources

### Animation References
- Motion documentation: https://motion.dev/
- Tailwind CSS v4: https://tailwindcss.com/

### UI Components
- shadcn/ui: https://ui.shadcn.com/
- Radix UI: https://www.radix-ui.com/

### Icons
- Lucide React: https://lucide.dev/

---

## ✅ Final Implementation Checklist

### Setup
- [ ] Install all dependencies
- [ ] Configure TypeScript
- [ ] Setup Vite
- [ ] Setup Tailwind CSS v4

### Styles
- [ ] Import Google Fonts
- [ ] Setup theme.css with color palette
- [ ] Configure custom CSS properties

### Components
- [ ] Create all UI components
- [ ] Implement all section components
- [ ] Add all animations
- [ ] Replace figma:asset imports

### Testing
- [ ] Test on desktop
- [ ] Test on mobile
- [ ] Test on tablet
- [ ] Cross-browser testing
- [ ] Performance testing

### Deployment
- [ ] Build production bundle
- [ ] Optimize images
- [ ] Deploy to hosting
- [ ] Test live site

---

**🎉 You're ready to build India Learns!**

For any questions about specific components, refer to the source files in the repository.

---

**Last Updated:** February 24, 2026
**Version:** 1.0.0
