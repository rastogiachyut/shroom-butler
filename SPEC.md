# Shroom Butler — Spec Sheet

**Last updated:** 2026-05-04  
**Repo:** https://github.com/rastogiachyut/shroom-butler  
**Stack:** React Native + Expo (TypeScript), Zustand, React Navigation  
**Local:** `~/projects/shroom-butler`

---

## 1. Vision

A mobile app that acts as a **personal growing assistant** for Martha tent mushroom cultivation (and microgreens). The user photographs their tent, divides it into a slot matrix, and inputs what's growing where. From that point on, **the app does the thinking** — tracking stages, advising on what to do and when, and helping troubleshoot when things go wrong.

**Core principle:** Once the user inputs the slot parameters, the app takes responsibility for planning and reminders.

---

## 2. User Flow (Ideal)

```
1. Open app → Home screen (list of tents)
2. Tap "Add Tent" → Camera opens
3. Take photo of Martha tent
4. App shows photo → user defines rows × columns (e.g., 4×3)
5. Grid overlay appears on photo → user can see and tap individual slots
6. Tap a slot → Setup wizard:
   - Organism type: Mushroom / Microgreen
   - Variety: (e.g., Oyster - Pink, Lion's Mane)
   - Substrate: (e.g., Straw, HWFP, Coco Coir)
   - Start date: (inoculation / planting date)
   - Notes (optional)
7. Slot is now "live" → app calculates current stage based on date + variety data
8. Home/Tent view shows all slots with their current stage (color-coded)
9. Tap a live slot → Slot Detail:
   - Current stage + timeline
   - What to do now (guidance actions for current stage)
   - What's coming next (preview of next stage requirements)
   - Photo log (user can add photos over time)
   - Notes
   - "Something's wrong" → Troubleshoot wizard
10. Troubleshoot wizard:
    - Select symptom (or let app suggest based on stage)
    - See possible causes ranked by likelihood
    - Get solutions with urgency levels
11. Notifications:
    - Stage transition alerts ("Your oysters should be pinning soon!")
    - Maintenance reminders ("Time to mist", "Increase FAE")
    - Problem alerts based on stage + time elapsed
```

---

## 3. What's Been Built (Scaffold)

### ✅ Infrastructure
- Expo + TypeScript project initialized and compiling
- Dependencies installed (zustand, react-navigation, expo-camera, etc.)
- Git repo with initial commit pushed to GitHub

### ✅ Type System (`src/types/index.ts`)
| Type | Status | Notes |
|------|--------|-------|
| `Tent` | Defined | id, name, photoUri, rows, columns, slots[] |
| `Slot` | Defined | row, col, status, optional grow |
| `SlotStatus` | Defined | empty, colonizing, pinning, fruiting, harvesting, harvested, flush-waiting, contaminated, failed, dormant |
| `Grow` | Defined | organismType, variety, substrate, stage, stageHistory, notes, flushCount |
| `MushroomVariety` | Defined | Full: temp/humidity ranges, colonization/fruiting days, FAE/light needs, difficulty |
| `MicrogreenVariety` | Defined | soakHours, growDays, blackoutDays, light/temp requirements |
| `Substrate` | Defined | type, preparation method, pasteurization required |
| `GrowStage` | Defined | 9 stages: inoculation → colonization → pinning → fruiting → harvest → flush-rest → contamination → complete → failed |
| `TroubleSymptom` | Defined | symptom → causes[] → solutions, urgency, prevention |
| `GuidanceAction` | Defined | title, description, frequency, stage, importance |
| `SlotReminder` | Defined | notification scheduling type |

### ✅ Seed Data (`src/data/seedData.ts`)
| Data | Count | Details |
|------|-------|---------|
| Mushroom varieties | 7 | Pearl/Pink/Blue/King Oyster, Lion's Mane, Shiitake, Reishi — all with Indian-relevant notes |
| Microgreen varieties | 5 | Sunflower, Radish, Mustard, Pea Shoots, Wheatgrass |
| Substrates | 7 | Straw, HWFP, Coco Coir, Grain Spawn, Sawdust, Hemp, Soil Mix — with prep methods |

### ✅ Guidance Engine Data (`src/data/guidanceData.ts`)
| Data | Count | Details |
|------|-------|---------|
| Troubleshooting symptoms | 8 | Green mold, slow colonization, no pinning, long stems, caps splitting, bacterial blotch, aborts, moldy microgreens |
| Guidance actions | 20+ | Stage-specific for mushrooms and microgreens, with frequency and importance levels |

### ✅ State Management (`src/store/appStore.ts`)
- Zustand store with actions: addTent, updateTent, deleteTent, updateSlot, startGrow, updateGrowStage, addNote, recordFlush, loadFromStorage

### ✅ Navigation (`App.tsx`)
- React Navigation stack: Home → Tent → Camera → SlotSetup → SlotDetail → Troubleshoot

### ⚠️ Screens (mostly placeholders)
| Screen | Status | What It Does |
|--------|--------|-------------|
| **HomeScreen** | ✅ Functional | Lists tents, empty state with "Add Martha Tent" button |
| **CameraScreen** | ❌ Placeholder | Just shows "Camera coming soon" text |
| **TentScreen** | ❌ Placeholder | Just shows "Tent view coming soon" text |
| **SlotSetupScreen** | ❌ Placeholder | Just shows "Slot setup coming soon" text |
| **SlotDetailScreen** | ❌ Placeholder | Just shows "Slot detail coming soon" text |
| **TroubleshootScreen** | ❌ Placeholder | Just shows "Troubleshooter coming soon" text |

### ❌ Not Built Yet
- No actual camera integration
- No photo storage
- No matrix grid overlay on photos
- No slot tap interaction
- No setup wizard UI
- No stage calculation logic (date-based)
- No guidance display UI
- No troubleshoot wizard UI
- No local persistence (AsyncStorage)
- No notification system
- No photo log per slot
- Empty `src/components/`, `src/services/`, `src/hooks/`, `src/utils/` directories

---

## 4. Gaps: Vision vs Current State

| Vision Feature | Current State |
|---------------|---------------|
| Take photo of tent | Camera screen is a placeholder |
| Define rows × cols grid on photo | Not started |
| See grid overlay on tent photo | Not started |
| Tap a slot to configure it | Not started |
| Setup wizard (variety, substrate, date) | Not started |
| Auto-calculate stage from date + variety | Not started |
| Show current stage per slot (color-coded) | Not started |
| Stage timeline with guidance | Not started |
| "What to do now" action list | Data exists, no UI |
| "What's coming next" preview | Not started |
| Troubleshoot wizard (symptom → solution) | Data exists, no UI |
| Photo log per slot | Not started |
| Notes per slot | Store supports it, no UI |
| Local persistence (survives app restart) | Store has loadFromStorage stub, no AsyncStorage wiring |
| Push notifications / reminders | Not started |

---

## 5. Build Plan — What to Make Next

### Phase 1: Core Loop (can use the app end-to-end)
> **Goal:** Photo → grid → configure slot → see stage → get guidance

| # | Task | Description | Priority |
|---|------|-------------|----------|
| 1.1 | **Camera capture** | Open camera, take photo, save URI to state | P0 |
| 1.2 | **Grid setup flow** | After photo, prompt rows × cols → generate empty slots | P0 |
| 1.3 | **Tent view with grid** | Show tent photo with grid overlay, tappable slots | P0 |
| 1.4 | **Slot setup wizard** | Pick organism type → variety → substrate → date → save | P0 |
| 1.5 | **Stage calculator** | Given variety + start date, determine current stage and estimated timeline | P0 |
| 1.6 | **Slot detail screen** | Show current stage, timeline, next actions, notes | P0 |
| 1.7 | **Guidance display** | Show relevant GuidanceActions for current stage | P1 |

### Phase 2: Polish & Persistence
> **Goal:** App survives restarts, looks good, feels usable

| # | Task | Description | Priority |
|---|------|-------------|----------|
| 2.1 | **AsyncStorage persistence** | Save/load tents & grows on app start/close | P0 |
| 2.2 | **Slot status colors** | Color-coded grid (green=growing, yellow=attention, red=problem, gray=empty) | P1 |
| 2.3 | **Photo log** | Add photos to a slot over time (progress tracking) | P1 |
| 2.4 | **Stage transition** | Manual stage advance + auto-detection prompts | P1 |
| 2.5 | **Flush tracking** | Record harvest weight per flush, track flush count | P1 |

### Phase 3: Troubleshoot & Notifications
> **Goal:** App proactively helps when things go wrong

| # | Task | Description | Priority |
|---|------|-------------|----------|
| 3.1 | **Troubleshoot wizard UI** | Select symptom → see causes → see solutions (ranked by urgency) | P1 |
| 3.2 | **Stage-aware suggestions** | If slot is in fruiting + no pins after X days → auto-suggest troubleshoot | P2 |
| 3.3 | **Local notifications** | "Time to mist", "Check colonization", stage transition alerts | P2 |
| 3.4 | **Notification scheduling** | Based on stage + variety timing data | P2 |

### Phase 4: Enhancement
> **Goal:** Make it genuinely useful day-to-day

| # | Task | Description | Priority |
|---|------|-------------|----------|
| 4.1 | **Microgreens full flow** | Adapt all screens for microgreens (soak → blackout → light → harvest) | P2 |
| 4.2 | **Environmental logging** | Optional: log temp/humidity readings manually | P3 |
| 4.3 | **Export data** | Export grow history as CSV or share summary | P3 |
| 4.4 | **Multiple tents** | Already modeled, just needs good UX for switching | P2 |
| 4.5 | **Variety editor** | Let users add custom varieties (not just seed data) | P3 |

---

## 6. Technical Decisions Needed

| Decision | Options | Default | Status |
|----------|---------|---------|--------|
| Grid overlay rendering | RN Skia vs SVG vs absolute-positioned Views | TBD | ❓ |
| Photo storage | FileSystem (local) vs Cloud (Firebase/S3) | Local FileSystem | ✅ Local for v1 |
| Camera library | expo-camera vs react-native-vision-camera | expo-camera | ✅ Installed |
| Navigation | Stack only vs Tab + Stack | Stack only for v1 | ✅ |
| State persistence | AsyncStorage + zustand middleware | AsyncStorage | ❓ Need to wire |
| Notifications | expo-notifications (local) | expo-notifications | ❓ Not installed yet |

---

## 7. File Map (Current)

```
shroom-butler/
├── App.tsx                          ✅ Navigation stack
├── app.json                         ✅ Expo config
├── README.md                        ✅ Project overview
├── index.ts                         ✅ Entry point
├── package.json                     ✅ Dependencies
├── tsconfig.json                    ✅ TypeScript config
└── src/
    ├── types/
    │   └── index.ts                 ✅ Full type system
    ├── data/
    │   ├── seedData.ts              ✅ Varieties + substrates
    │   └── guidanceData.ts          ✅ Guidance actions + troubleshooting
    ├── store/
    │   └── appStore.ts              ✅ Zustand store
    ├── screens/
    │   ├── HomeScreen.tsx           ✅ Functional (tent list)
    │   ├── CameraScreen.tsx         ❌ Placeholder
    │   ├── TentScreen.tsx           ❌ Placeholder
    │   ├── SlotSetupScreen.tsx      ❌ Placeholder
    │   ├── SlotDetailScreen.tsx     ❌ Placeholder
    │   └── TroubleshootScreen.tsx   ❌ Placeholder
    ├── components/                  ❌ Empty
    ├── services/                    ❌ Empty
    ├── hooks/                       ❌ Empty
    ├── utils/                       ❌ Empty
    └── navigation/                  ❌ Empty (nav is in App.tsx)
```

---

## 8. Open Questions

1. **Grid overlay approach** — Should we use a proper canvas (RN Skia) or can we get away with absolute-positioned Views with borders? Skia is more flexible but heavier.
2. **Offline-first** — Should the app work fully offline? (Probably yes for v1)
3. **Microgreens priority** — Should microgreens be a first-class citizen from day 1, or a "mode" that gets added later?
4. **Multi-tent** — Do you plan to track multiple Martha tents? The data model supports it already.
5. **Data sharing** — Any interest in sharing grow logs with a community, or purely personal?

---

*This spec should be updated as we build. Mark tasks with ✅ when done.*
