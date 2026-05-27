import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../lib/store'
import Icon from './Icon'

export function Header() {
  const { setModal, setTab, filterCount, showToast } = useStore()
  const fc = filterCount()
  return (
    <header className="glass sticky top-0 z-30 border-b border-line/60">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-1.5">
          <span className="text-xl">🌍</span>
          <b className="text-lg font-extrabold tracking-tight text-ink">PLAZA</b>
        </div>
        <div className="flex items-center gap-0.5">
          <button className="relative w-9 h-9 grid place-items-center text-ink rounded-full active:bg-surface2" onClick={() => setModal('filter')} title="סינון">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>
            {fc > 0 && <span className="absolute -top-0.5 -right-0.5 bg-acc text-white text-[9px] font-extrabold min-w-[16px] h-4 px-1 rounded-full grid place-items-center">{fc}</span>}
          </button>
          <button className="w-9 h-9 grid place-items-center text-ink rounded-full active:bg-surface2" onClick={() => setTab('rooms')} title="צ'אטים"><Icon name="comment" size={20} /></button>
          <button className="w-9 h-9 grid place-items-center text-ink rounded-full active:bg-surface2 relative" onClick={() => showToast('🔔 התראות — בקרוב')}>
            <Icon name="bell" size={20} /><span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-bad" />
          </button>
        </div>
      </div>
    </header>
  )
}

function useJitter(base: number, amp: number) {
  const [n, setN] = useState(base)
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.max(1, v + Math.floor(Math.random() * amp - amp / 2))), 2500)
    return () => clearInterval(t)
  }, [])
  return n.toLocaleString('en-US')
}

export function StatsBar() {
  const reg = useJitter(128940, 8)
  const onl = useJitter(8302, 40)
  const posts = useJitter(2417, 14)
  const Cell = ({ v, l, dot }: { v: string; l: string; dot?: boolean }) => (
    <div className="flex-1 bg-surface border border-line rounded-xl py-2 text-center">
      <b className="block text-ink text-[15px] font-extrabold tabular-nums flex items-center justify-center gap-1.5">{dot && <span className="w-1.5 h-1.5 rounded-full bg-ok inline-block animate-pulse" />}{v}</b>
      <small className="text-mut text-[10px] font-semibold">{l}</small>
    </div>
  )
  return (
    <div className="flex gap-2 px-3 pt-3">
      <Cell v={reg} l="רשומים" />
      <Cell v={onl} l="אונליין" dot />
      <Cell v={posts} l="פוסטים 48ש׳" />
    </div>
  )
}

const NAV = [
  { id: 'feed', icon: 'home', label: 'בית' },
  { id: 'search', icon: 'search', label: 'חיפוש' },
  { id: 'create', icon: 'plus', label: '' },
  { id: 'rooms', icon: 'comment', label: 'חדרי צאט' },
  { id: 'profile', icon: 'user', label: 'פרופיל' },
] as const

export function BottomNav() {
  const { tab, setTab, setRoom, showToast } = useStore()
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
          <button key={n.id} onClick={() => { setRoom(null); setTab(n.id as any) }}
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
          className="absolute bottom-24 inset-x-6 z-[60] glass border border-line rounded-2xl px-4 py-3 text-center text-sm font-semibold text-ink shadow-float">
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
