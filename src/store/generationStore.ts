import { create } from 'zustand';

interface Generation {
  id: string;
  type: 'loop' | 'beat' | 'hum2midi' | 'master';
  input_params: {
    mood?: string;
    genre?: string;
    bpm?: number;
    key?: string;
    prompt?: string;
  };
  audio_url?: string;
  midi_url?: string;
  status: 'pending' | 'completed' | 'failed';
  cost_credits: number;
  created_at: Date;
}

interface GenerationState {
  generations: Generation[];
  currentGeneration: Generation | null;
  isGenerating: boolean;
  addGeneration: (generation: Generation) => void;
  updateGeneration: (id: string, updates: Partial<Generation>) => void;
  setCurrentGeneration: (generation: Generation | null) => void;
  setGenerating: (generating: boolean) => void;
}

export const useGenerationStore = create<GenerationState>((set) => ({
  generations: [],
  currentGeneration: null,
  isGenerating: false,
  addGeneration: (generation) =>
    set((state) => ({
      generations: [generation, ...state.generations],
    })),
  updateGeneration: (id, updates) =>
    set((state) => ({
      generations: state.generations.map((gen) =>
        gen.id === id ? { ...gen, ...updates } : gen
      ),
      currentGeneration:
        state.currentGeneration?.id === id
          ? { ...state.currentGeneration, ...updates }
          : state.currentGeneration,
    })),
  setCurrentGeneration: (generation) => set({ currentGeneration: generation }),
  setGenerating: (isGenerating) => set({ isGenerating }),
}));