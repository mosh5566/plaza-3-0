import { create } from 'zustand'
import type { Post } from './seed'

type Tab = 'feed' | 'search' | 'rooms' | 'profile'
type Gender = 'all' | 'male' | 'female'

interface Filters { langs: string[]; countries: string[]; topics: string[]; types: string[]; gender: Gender }

interface State {
  tab: Tab
  setTab: (t: Tab) => void
  room: string | null
  setRoom: (r: string | null) => void
  modal: null | 'filter'
  setModal: (m: null | 'filter') => void
  likes: Record<string, boolean>
  saves: Record<string, boolean>
  votes: Record<string, number>
  hidden: string[]
  toggleLike: (id: string) => void
  toggleSave: (id: string) => void
  vote: (id: string, i: number) => void
  hide: (id: string) => void
  filters: Filters
  setFilters: (f: Filters) => void
  filterCount: () => number
  passes: (p: Post) => boolean
  toast: string
  showToast: (t: string) => void
}

const emptyFilters: Filters = { langs: [], countries: [], topics: [], types: [], gender: 'all' }

export const useStore = create<State>((set, get) => ({
  tab: 'feed',
  setTab: (t) => set({ tab: t }),
  room: null,
  setRoom: (r) => set({ room: r }),
  modal: null,
  setModal: (m) => set({ modal: m }),
  likes: {}, saves: {}, votes: {}, hidden: [],
  toggleLike: (id) => set((s) => ({ likes: { ...s.likes, [id]: !s.likes[id] } })),
  toggleSave: (id) => { const on = !get().saves[id]; get().showToast(on ? '🔖 נשמר' : 'הוסר'); set((s) => ({ saves: { ...s.saves, [id]: on } })) },
  vote: (id, i) => { if (get().votes[id] != null) { get().showToast('כבר הצבעת 🗳️'); return } get().showToast('✅ ההצבעה נקלטה'); set((s) => ({ votes: { ...s.votes, [id]: i } })) },
  hide: (id) => { get().showToast('🙈 הפוסט הוסתר'); set((s) => ({ hidden: [...s.hidden, id] })) },
  filters: emptyFilters,
  setFilters: (f) => { set({ filters: f }); get().showToast('✅ הסינון הוחל') },
  filterCount: () => { const f = get().filters; return f.langs.length + f.countries.length + f.topics.length + f.types.length + (f.gender !== 'all' ? 1 : 0) },
  passes: (p) => {
    const f = get().filters
    if (get().hidden.includes(p.id)) return false
    if (f.gender !== 'all' && p.gender !== 'all' && p.gender !== f.gender) return false
    if (f.langs.length && !f.langs.includes(p.lang)) return false
    if (f.countries.length && !f.countries.includes(p.country)) return false
    if (f.topics.length && !f.topics.includes(p.topicId)) return false
    if (f.types.length && !f.types.includes(p.type)) return false
    return true
  },
  toast: '',
  showToast: (t) => { set({ toast: t }); clearTimeout((window as any)._tt); (window as any)._tt = setTimeout(() => set({ toast: '' }), 2200) },
}))
