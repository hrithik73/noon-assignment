# Interactive E-Commerce Product Gallery

## Demo

Click the thumbnail to watch the demo video on YouTube:

<a href="https://youtube.com/shorts/ck6ljoi2-lk" target="_blank">
  <img src="./docs/image.png" alt="Vaya Demo Video" width="400" style="max-width: 100%; max-height: 500px; height: auto; object-fit: contain; border-radius: 8px; cursor: pointer;" />
</a>

A highly polished, performant React Native product gallery with smooth animations, hero transitions, and delightful user interactions.

## Tech Stack

| Technology                     | Version | Purpose                        |
| ------------------------------ | ------- | ------------------------------ |
| React Native                   | 0.83.2  | Mobile framework               |
| Expo SDK                       | 55      | Managed workflow               |
| TypeScript                     | ~5.9.2  | Type safety                    |
| react-native-reanimated        | 4.2.2   | 60 FPS animations on UI thread |
| react-native-gesture-handler   | 2.30.0  | Native gesture handling        |
| @react-navigation/native-stack | 7.14.4  | Native stack navigation        |
| zustand                        | 5.0.11  | Lightweight state management   |
| expo-image                     | 55.0.6  | Optimized image loading        |

## Features

### Core Features

- **Product Gallery**: 2-column grid with performant FlatList and memoized items
- **Hero Transition**: Shared element animation when navigating to product details
- **Image Carousel**: Horizontal paged carousel with parallax/depth effect
- **Add to Cart Animation**:
  - Cart badge bounce feedback
  - Flying image animation from product to cart icon

### Performance Optimizations

- All animations run at 60 FPS using Reanimated's worklets on the native UI thread
- Memoized list items with primitive props for efficient re-renders
- Hoisted callbacks and stable references throughout
- GPU-accelerated animations using only `transform` and `opacity`
- `expo-image` with memory-disk caching for smooth image loading

## Project Structure

```
App.tsx
index.ts
app.json
babel.config.js
package.json
tsconfig.json
DESIGN_LIAISON_NOTE.md
src/
├── assets/
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── components/
│   ├── cart-badge.tsx        # Animated cart icon with count
│   ├── flying-image.tsx      # Add-to-cart fly animation
│   ├── image-carousel.tsx    # Paged carousel with parallax
│   └── product-card.tsx      # Grid item with animated press
├── screens/
│   ├── product-detail-screen.tsx
│   └── product-gallery-screen.tsx
├── data/
│   └── products.ts           # Mock product data
├── design-system/
│   ├── index.ts              # Re-export entrypoint
│   └── tokens.ts             # Color, spacing, radius, size, shadow, typography tokens
├── navigation/
│   └── app-navigator.tsx     # Native stack navigator
├── store/
│   └── cart-store.ts         # Zustand state management
└── types/
    └── index.ts              # TypeScript interfaces
```

## Design System

The app now uses a lightweight design-system layer instead of scattering raw hex codes and repeated spacing/type values across components.

- `src/design-system/tokens.ts` contains the semantic tokens for:
  - colors
  - spacing
  - radii
  - sizes
  - layout
  - shadows
  - typography
- `src/design-system/index.ts` re-exports the design-system API for cleaner imports.
- Screens and shared components consume these tokens so visual changes can be made centrally without touching each file individually.

Example import:

```typescript
import { colors, spacing, typography } from '../design-system';
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- iOS Simulator or Android Emulator
- Expo Go app (for physical device testing)

### Installation

```bash
# Install dependencies with Bun
bun install

# Or install dependencies with npm
npm install

# Start the development server
npm run start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## Architecture

### State Management (Zustand)

Using Zustand with selectors for granular re-renders:

```typescript
// Only re-renders when item count changes
const itemCount = useCartStore(selectItemCount);

// Triggers bounce animation without full re-render
const bounceKey = useCartStore(selectBounceKey);
```

### Animation Strategy

All animations follow these principles:

1. **GPU-accelerated properties only**: `transform` and `opacity`
2. **State-driven animations**: Store state (pressed: 0/1), derive visuals
3. **UI thread execution**: Using `useAnimatedStyle` and `useDerivedValue`
4. **React Compiler compatibility**: Using `.get()` and `.set()` methods

### Shared Element Transitions

Custom spring-based shared transitions for hero animations:

```typescript
SharedTransition.custom((values) => {
  'worklet';
  return {
    width: withSpring(values.targetWidth, { damping: 15, stiffness: 120 }),
    height: withSpring(values.targetHeight, { damping: 15, stiffness: 120 }),
    originX: withSpring(values.targetOriginX, { damping: 15, stiffness: 120 }),
    originY: withSpring(values.targetOriginY, { damping: 15, stiffness: 120 }),
  };
});
```

## Performance Verification

> Verified 60 FPS performance using React Native Flipper Performance Monitor. All animations are driven by Reanimated's `useAnimatedStyle` running entirely on the native UI thread, with no JavaScript thread involvement during animations.

## Known Limitations & Trade-offs

1. **Shared Transition on First Image Only**: To avoid complexity with carousel state during transitions, only the first product image participates in the hero animation.

2. **Flying Image Uses Fixed Positions**: The fly-to-cart animation uses approximate screen positions rather than measuring actual element positions for simplicity.

3. **No Persistence**: Cart state is in-memory only and resets on app restart.

## License

MIT
