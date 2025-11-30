import { create } from 'zustand'
import type { AOI } from '../types/aoi'

const STORAGE_KEY = 'aoi-map-aois'

const loadInitialAois = (): AOI[] => {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as AOI[]
  } catch {
    return []
  }
}

const persistAois = (aois: AOI[]) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(aois))
  } catch {
    // ignore quota / privacy errors
  }
}

interface AOIState {
  aois: AOI[]
  selectedAoiId: string | null
  showWms: boolean
  showAois: boolean
  addAOI: (aoi: AOI) => void
  selectAOI: (id: string | null) => void
  deleteAOI: (id: string) => void
  toggleShowWms: () => void
  toggleShowAois: () => void
}

export const useAoiStore = create<AOIState>((set) => ({
  aois: loadInitialAois(),
  selectedAoiId: null,
  showWms: true,
  showAois: true,

  addAOI: (aoi) =>
    set((state) => {
      const updated = [...state.aois, aoi]
      persistAois(updated)
      return { aois: updated }
    }),

  selectAOI: (id) => set({ selectedAoiId: id }),

  deleteAOI: (id) =>
    set((state) => {
      const updated = state.aois.filter((a) => a.id !== id)
      persistAois(updated)
      return {
        aois: updated,
        selectedAoiId: state.selectedAoiId === id ? null : state.selectedAoiId,
      }
    }),

  toggleShowWms: () =>
    set((state) => ({
      showWms: !state.showWms,
    })),

  toggleShowAois: () =>
    set((state) => ({
      showAois: !state.showAois,
    })),
}))
