import { create } from 'zustand';
import type { Tent, TentId, Slot, Grow, GrowStage, Note } from '../types';

interface AppState {
  // === Tents ===
  tents: Tent[];
  activeTentId: TentId | null;

  // === Actions ===
  addTent: (tent: Tent) => void;
  updateTent: (id: TentId, updates: Partial<Tent>) => void;
  deleteTent: (id: TentId) => void;
  setActiveTent: (id: TentId | null) => void;

  // === Slots ===
  updateSlot: (tentId: TentId, slotId: string, updates: Partial<Slot>) => void;

  // === Grows ===
  startGrow: (tentId: TentId, slotId: string, grow: Grow) => void;
  updateGrowStage: (tentId: TentId, slotId: string, stage: GrowStage, notes?: string) => void;
  addNote: (tentId: TentId, slotId: string, note: Note) => void;
  recordFlush: (tentId: TentId, slotId: string, weightGrams?: number) => void;

  // === Persistence ===
  loadFromStorage: (data: Partial<AppState>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  tents: [],
  activeTentId: null,

  addTent: (tent) =>
    set((state) => ({ tents: [...state.tents, tent] })),

  updateTent: (id, updates) =>
    set((state) => ({
      tents: state.tents.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t)),
    })),

  deleteTent: (id) =>
    set((state) => ({
      tents: state.tents.filter((t) => t.id !== id),
      activeTentId: state.activeTentId === id ? null : state.activeTentId,
    })),

  setActiveTent: (id) => set({ activeTentId: id }),

  updateSlot: (tentId, slotId, updates) =>
    set((state) => ({
      tents: state.tents.map((tent) =>
        tent.id === tentId
          ? {
              ...tent,
              slots: tent.slots.map((s) => (s.id === slotId ? { ...s, ...updates } : s)),
              updatedAt: new Date().toISOString(),
            }
          : tent
      ),
    })),

  startGrow: (tentId, slotId, grow) =>
    set((state) => ({
      tents: state.tents.map((tent) =>
        tent.id === tentId
          ? {
              ...tent,
              slots: tent.slots.map((s) =>
                s.id === slotId ? { ...s, status: 'colonizing', grow } : s
              ),
              updatedAt: new Date().toISOString(),
            }
          : tent
      ),
    })),

  updateGrowStage: (tentId, slotId, stage, notes) =>
    set((state) => ({
      tents: state.tents.map((tent) =>
        tent.id === tentId
          ? {
              ...tent,
              slots: tent.slots.map((s) => {
                if (s.id !== slotId || !s.grow) return s;
                const updatedGrow: Grow = {
                  ...s.grow,
                  stage,
                  stageHistory: [
                    ...s.grow.stageHistory,
                    { stage, enteredAt: new Date().toISOString(), notes },
                  ],
                };
                const statusMap: Record<GrowStage, Slot['status']> = {
                  inoculation: 'colonizing',
                  colonization: 'colonizing',
                  pinning: 'pinning',
                  fruiting: 'fruiting',
                  harvest: 'harvesting',
                  'flush-rest': 'flush-waiting',
                  contamination: 'contaminated',
                  complete: 'harvested',
                  failed: 'failed',
                };
                return {
                  ...s,
                  status: statusMap[stage] || s.status,
                  grow: updatedGrow,
                };
              }),
              updatedAt: new Date().toISOString(),
            }
          : tent
      ),
    })),

  addNote: (tentId, slotId, note) =>
    set((state) => ({
      tents: state.tents.map((tent) =>
        tent.id === tentId
          ? {
              ...tent,
              slots: tent.slots.map((s) => {
                if (s.id !== slotId || !s.grow) return s;
                return {
                  ...s,
                  grow: { ...s.grow, notes: [...s.grow.notes, note] },
                };
              }),
              updatedAt: new Date().toISOString(),
            }
          : tent
      ),
    })),

  recordFlush: (tentId, slotId, weightGrams) =>
    set((state) => ({
      tents: state.tents.map((tent) =>
        tent.id === tentId
          ? {
              ...tent,
              slots: tent.slots.map((s) => {
                if (s.id !== slotId || !s.grow) return s;
                const flushNumber = s.grow.flushCount + 1;
                return {
                  ...s,
                  grow: {
                    ...s.grow,
                    flushCount: flushNumber,
                    flushHistory: [
                      ...s.grow.flushHistory,
                      {
                        flushNumber,
                        harvestDate: new Date().toISOString(),
                        estimatedWeightGrams: weightGrams,
                      },
                    ],
                  },
                };
              }),
              updatedAt: new Date().toISOString(),
            }
          : tent
      ),
    })),

  loadFromStorage: (data) => set((state) => ({ ...state, ...data })),
}));
