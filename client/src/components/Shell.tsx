import { motion, AnimatePresence } from 'framer-motion'
import { STORIES } from '../lib/seed'
import { useStore } from '../lib/store'
import Icon from './Icon'

export function Header() {
  const { showToast } = useStore()
  return (
    <header className="glass sticky top-0 z-30 border-b border-line/60">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-1.5">
          <span className="text-xl">🌍</span>
          <b className="text-lg font-extrabold tracking-tight text-ink">PLAZA</b>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-9 h-9 grid place-items-center text-ink rounded-full active:bg-surface2" onClick={() => showToast('🌐 שפה — בקרוב')}><Icon name="globe" size={20} /></button>
          <button className="w-9 h-9 grid place-items-center text-ink rounded-full active:bg-surface2 relative" onClick={() => showToast('🔔 התראות — בקרוב')}>
            <Icon name="bell" size={20} /><span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-bad" />
          </button>
        </div>
      </div>
    </header>
  )
}

export function Stories() {
  const { showToast } = useStore()
  return (
    <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 py-3 border-b border-line/60 bg-surface">
      {STORIES.map((s, i) => (
        <button key={i} className="flex flex-col items-center gap-1 shrink-0" onClick={() => showToast(s.me ? '➕ הוסף סטורי' : `סטורי של ${s.name}`)}>
          <div className={`relative p-[2.5px] rounded-full ${s.live ? 'bg-gradient-to-tr from-bad to-acc' : s.me ? 'bg-line' : 'bg-gradient-to-tr from-acc to-acc2'}`}>
            <img src={s.avatar} className="w-14 h-14 rounded-full object-cover ring-2 ring-surface" />
            {s.me && <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-acc text-white grid place-items-center text-xs ring-2 ring-surface">+</span>}
            {s.live && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-extrabold bg-bad text-white px-1.5 rounded">LIVE</span>}
          </div>
          <span className="text-[11px] text-sub max-w-[58px] truncate">{s.name}</span>
        </button>
      ))}
    </div>
  )
}

const NAV = [
  { id: 'feed', icon: 'home', label: 'בית' },
  { id: 'search', icon: 'search', label: 'חיפוש' },
  { id: 'create', icon: 'plus', label: '' },
  { id: 'live', icon: 'live', label: 'Live' },
  { id: 'profile', icon: 'user', label: 'פרופיל' },
] as const

export function BottomNav() {
  const { tab, setTab, showToast } = useStore()
  return (
    <nav className="glass border-t border-line/60 flex items-center justify-around h-16 pb-[env(safe-area-inset-bottom)] z-30">
      {NAV.map((n) => {
        if (n.id === 'create')
          return (
            <button key={n.id} onClick={() => showToast('➕ יצירת פוסט — בקרוב')}
              className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-acc to-acc2 text-white grid place-items-center shadow-glow -mt-1 active:scale-95 transition">
              <Icon name="plus" size={24} />
            </button>
          )
        const on = tab === n.id
        return (
          <button key={n.id} onClick={() => setTab(n.id as any)}
            className={`flex flex-col items-center gap-0.5 flex-1 ${on ? 'text-acc' : 'text-mut'}`}>
            <Icon name={n.icon} size={22} fill={on && (n.id === 'feed' || n.id === 'profile')} />
            <span className="text-[10px] font-bold">{n.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export function Toast() {
  const { toast } = useStore()
  return (
    <AnimatePresence>
      {toast && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
          className="absolute bottom-24 inset-x-6 z-50 glass border border-line rounded-2xl px-4 py-3 text-center text-sm font-semibold text-ink shadow-float">
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
