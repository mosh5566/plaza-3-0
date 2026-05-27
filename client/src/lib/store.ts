import { create } from 'zustand'

type Tab = 'feed' | 'search' | 'live' | 'profile'

interface State {
  tab: Tab
  setTab: (t: Tab) => void
  likes: Record<string, boolean>
  saves: Record<string, boolean>
  votes: Record<string, number>
  toggleLike: (id: string) => void
  toggleSave: (id: string) => void
  vote: (id: string, i: number) => void
  toast: string
  showToast: (t: string) => void
}

export const useStore = create<State>((set, get) => ({
  tab: 'feed',
  setTab: (t) => set({ tab: t }),
  likes: {},
  saves: {},
  votes: {},
  toggleLike: (id) => set((s) => ({ likes: { ...s.likes, [id]: !s.likes[id] } })),
  toggleSave: (id) => {
    const on = !get().saves[id]
    get().showToast(on ? '🔖 נשמר' : 'הוסר מהשמורים')
    set((s) => ({ saves: { ...s.saves, [id]: on } }))
  },
  vote: (id, i) => {
    if (get().votes[id] != null) { get().showToast('כבר הצבעת 🗳️'); return }
    get().showToast('✅ ההצבעה נקלטה')
    set((s) => ({ votes: { ...s.votes, [id]: i } }))
  },
  toast: '',
  showToast: (t) => {
    set({ toast: t })
    clearTimeout((window as any)._tt)
    ;(window as any)._tt = setTimeout(() => set({ toast: '' }), 2200)
  },
}))
