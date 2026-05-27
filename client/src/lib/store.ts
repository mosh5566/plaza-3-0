import { create } from 'zustand'
import { POSTS, type Post } from './seed'

type Tab = 'feed' | 'search' | 'rooms' | 'profile'
type Gender = 'all' | 'male' | 'female'
export interface Comment { id: string; name: string; avatar: string; text: string; when: string; mine?: boolean; replyTo?: string }

interface Filters { langs: string[]; countries: string[]; topics: string[]; types: string[]; gender: Gender }

interface State {
  tab: Tab; setTab: (t: Tab) => void
  room: string | null; setRoom: (r: string | null) => void
  modal: null | 'filter'; setModal: (m: null | 'filter') => void
  creating: boolean; setCreating: (b: boolean) => void
  // נתונים
  posts: Post[]
  comments: Record<string, Comment[]>
  addPost: (p: Post) => void
  updatePost: (id: string, text: string) => void
  deletePost: (id: string) => void
  addComment: (postId: string, c: Comment) => void
  // אינטראקציות
  likes: Record<string, boolean>; saves: Record<string, boolean>; votes: Record<string, number>; hidden: string[]; notif: Record<string, boolean>
  toggleLike: (id: string) => void
  toggleSave: (id: string) => void
  vote: (id: string, i: number) => void
  hide: (id: string) => void
  toggleNotif: (id: string) => void
  // סינון
  filters: Filters; setFilters: (f: Filters) => void
  filterCount: () => number
  passes: (p: Post) => boolean
  toast: string; showToast: (t: string) => void
}

const emptyFilters: Filters = { langs: [], countries: [], topics: [], types: [], gender: 'all' }
const av = (n: number) => `https://i.pravatar.cc/150?img=${n}`
const seedComments = (): Record<string, Comment[]> => {
  const r: Record<string, Comment[]> = {}
  POSTS.forEach((p, i) => { r[p.id] = [
    { id: 'c' + i + 'a', name: 'מירב', avatar: av(47), text: 'וואו תודה ששיתפת! 🔥', when: 'לפני 2 דק׳' },
    { id: 'c' + i + 'b', name: 'Alex', avatar: av(12), text: 'this is why I stay all day ❤️', when: '5 min' },
  ] })
  return r
}

export const useStore = create<State>((set, get) => ({
  tab: 'feed', setTab: (t) => set({ tab: t }),
  room: null, setRoom: (r) => set({ room: r }),
  modal: null, setModal: (m) => set({ modal: m }),
  creating: false, setCreating: (b) => set({ creating: b }),
  posts: [...POSTS],
  comments: seedComments(),
  addPost: (p) => { set((s) => ({ posts: [p, ...s.posts], comments: { ...s.comments, [p.id]: [] } })); get().showToast('🚀 פורסם! הפוסט עלה לכיכר') },
  updatePost: (id, text) => { set((s) => ({ posts: s.posts.map((p) => p.id === id ? { ...p, text } : p) })); get().showToast('✏️ הפוסט עודכן') },
  deletePost: (id) => { set((s) => ({ posts: s.posts.filter((p) => p.id !== id) })); get().showToast('🗑️ הפוסט נמחק') },
  addComment: (postId, c) => set((s) => ({ comments: { ...s.comments, [postId]: [...(s.comments[postId] || []), c] }, posts: s.posts.map((p) => p.id === postId ? { ...p, comments: p.comments + 1 } : p) })),
  likes: {}, saves: {}, votes: {}, hidden: [], notif: {},
  toggleLike: (id) => set((s) => ({ likes: { ...s.likes, [id]: !s.likes[id] } })),
  toggleSave: (id) => { const on = !get().saves[id]; get().showToast(on ? '🔖 נשמר — יישאר גם אחרי שייעלם' : 'הוסר מהשמורים'); set((s) => ({ saves: { ...s.saves, [id]: on } })) },
  vote: (id, i) => { if (get().votes[id] != null) { get().showToast('כבר הצבעת 🗳️'); return } get().showToast('✅ ההצבעה נקלטה'); set((s) => ({ votes: { ...s.votes, [id]: i } })) },
  hide: (id) => { get().showToast('🙈 הפוסט הוסתר מהפיד'); set((s) => ({ hidden: [...s.hidden, id] })) },
  toggleNotif: (id) => { const on = !get().notif[id]; get().showToast(on ? '🔔 התראות על הפוסט הופעלו' : '🔕 התראות בוטלו'); set((s) => ({ notif: { ...s.notif, [id]: on } })) },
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
  toast: '', showToast: (t) => { set({ toast: t }); clearTimeout((window as any)._tt); (window as any)._tt = setTimeout(() => set({ toast: '' }), 2200) },
}))
