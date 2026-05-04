# 🍄 Shroom Butler

A growing guide app for Martha tent mushroom cultivation (and microgreens). Track your slots, get step-by-step guidance, and troubleshoot when things go wrong.

## Features

- **Photo → Matrix**: Take a photo of your Martha tent, divide it into a slot grid, and tag each slot
- **Slot Tracking**: Input mushroom variety, substrate, inoculation date — the app handles the rest
- **Growing Guide Engine**: Stage-by-stage guidance (colonization → pinning → fruiting → harvest) with timeline predictions
- **Smart Alerts**: "Time to mist", "Increase FAE", "Check for contamination" — contextual reminders based on each slot's stage
- **Troubleshooting**: What to do when things go wrong (mold, aborts, slow colonization, etc.)
- **Microgreens Support**: Slot matrix works for microgreens trays too

## Tech Stack

- React Native + Expo (TypeScript)
- Expo Camera + Image Manipulator
- React Navigation
- Zustand (state management)
- AsyncStorage (local persistence)

## Project Structure

```
src/
├── screens/        # App screens
├── components/     # Reusable UI components
├── navigation/     # Nav config
├── store/          # Zustand stores
├── models/         # Data models
├── services/       # Business logic (growing guide engine, scheduler)
├── data/           # Seed data (mushroom profiles, substrate guides, troubleshooting DB)
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
└── utils/          # Helpers
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npx expo start

# Run on Android
npm run android

# Run on iOS (requires macOS)
npm run ios
```

## Slot Lifecycle

```
Setup → Colonization → Pinning → Fruiting → Harvest
   │         │            │          │          │
   └─────────┴────────────┴──────────┴──────────┘
              (app guides you through each stage)
```

## License

MIT
