import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store'
import { ROOMS, ROOM_MSGS } from '../lib/seed'
import { translate } from '../lib/translate'
import Icon from './Icon'

function MsgBubble({ m, trAll }: { m: any; trAll: boolean }) {
  const [tr, setTr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => { if (trAll && !tr) doTr() }, [trAll])
  const doTr = async () => {
    if (tr) { setTr(null); return }
    setBusy(true); const t = await translate(m.t); setBusy(false); setTr(t || m.tl || '—')
  }
  return (
    <div className={`flex flex-col max-w-[82%] ${m.mine ? 'items-start' : 'items-end ml-auto'}`}>
      <span className="text-[11px] text-sub font-bold px-1 mb-0.5">{m.w}</span>
      <div className={`px-3.5 py-2.5 rounded-2xl text-sm ${m.mine ? 'bg-acc text-white rounded-tl-md' : 'bg-surface border border-line text-ink rounded-tr-md'}`}>{m.t}</div>
      {!m.mine && <button onClick={doTr} className="text-[11px] text-acc font-bold px-1 mt-0.5">{busy ? '⏳' : tr ? 'הסתר' : '🌐 תרגם'}</button>}
      {tr && <div className="text-[12px] text-acc px-1 mt-0.5">🌐 {tr}</div>}
    </div>
  )
}

const av = (n: number) => `https://i.pravatar.cc/150?img=${n}`
const img = (s: string) => `https://picsum.photos/seed/${s}/300/300`
const TRENDING = ['🌍 חדשות עולם', '⚽ ספורט', '🎵 מוזיקה', '💻 טכנולוגיה', '🍕 אוכל', '✈️ טיולים', '🎨 אמנות', '💼 דרושים', '🚗 רכב', '🧠 בריאות']

export function Search() {
  const { showToast } = useStore()
  const [q, setQ] = useState('')
  return (
    <div className="p-4 space-y-5">
      <div className="flex items-center gap-2 bg-surface2 rounded-2xl px-4 py-3">
        <Icon name="search" size={18} className="text-mut" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="חפש נושא, מקום, אנשים, מילה בכל שפה..." className="flex-1 bg-transparent outline-none text-ink text-sm" />
      </div>
      <div>
        <h3 className="font-extrabold text-ink mb-3">🔥 טרנדים עכשיו</h3>
        <div className="flex flex-wrap gap-2">
          {TRENDING.map((t) => <button key={t} onClick={() => showToast(t)} className="bg-surface border border-line rounded-full px-3.5 py-2 text-sm font-semibold text-ink active:scale-95 transition">{t}</button>)}
        </div>
      </div>
      <div>
        <h3 className="font-extrabold text-ink mb-3">📸 גלה</h3>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }).map((_, i) => <img key={i} src={img('disc' + i)} className="w-full aspect-square object-cover rounded-lg" onClick={() => showToast('פתח פוסט')} />)}
        </div>
      </div>
    </div>
  )
}

function members(id: string) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 900; return (80 + h).toLocaleString('en-US') }

export function Rooms() {
  const { room, setRoom } = useStore()
  const [q, setQ] = useState('')
  if (room) return <RoomChat />
  const list = ROOMS.filter((r) => !q || r[1].includes(q))
  return (
    <div className="p-4">
      <div className="mb-3">
        <h2 className="text-xl font-extrabold text-ink">💬 חדרי צאט</h2>
        <p className="text-sub text-sm">חדר לכל קטגוריה · ההודעות נעלמות תוך 48 שעות</p>
      </div>
      <div className="flex items-center gap-2 bg-surface2 rounded-2xl px-4 py-2.5 mb-4">
        <Icon name="search" size={16} className="text-mut" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="חפש חדר/קטגוריה..." className="flex-1 bg-transparent outline-none text-ink text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {list.map((r) => (
          <motion.button key={r[0]} whileTap={{ scale: 0.97 }} onClick={() => setRoom(r[0])}
            className="bg-surface rounded-2xl shadow-soft p-4 flex flex-col gap-2 text-right">
            <span className="text-2xl">{r[2]}</span>
            <span className="font-bold text-ink text-sm">{r[1]}</span>
            <span className="text-mut text-[11px] flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-ok inline-block" />{members(r[0])} מחוברים</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

function RoomChat() {
  const { room, setRoom, showToast } = useStore()
  const r = ROOMS.find((x) => x[0] === room)!
  const seed = ROOM_MSGS[room!] || ROOM_MSGS.default
  const [msgs, setMsgs] = useState(seed.map((m) => ({ ...m, mine: false })))
  const [trAll, setTrAll] = useState(false)
  const [text, setText] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])
  const send = () => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { w: 'אתה', av: 12, t: text.trim(), mine: true } as any])
    setText('')
    setTimeout(() => setMsgs((m) => [...m, { w: r[1], av: 33, t: 'תודה ששיתפת! 🙌', mine: false } as any]), 1400)
  }
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-3 py-2.5 border-b border-line bg-surface">
        <button onClick={() => setRoom(null)} className="text-ink text-xl w-9 h-9 grid place-items-center">→</button>
        <div className="flex-1">
          <div className="font-extrabold text-ink flex items-center gap-1.5">{r[2]} {r[1]}</div>
          <div className="text-[11px] text-sub flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-ok inline-block" />{members(r[0])} מחוברים · נעלם תוך 48ש׳</div>
        </div>
        <button onClick={() => setTrAll((v) => !v)} className={`text-xs font-bold px-3 py-2 rounded-lg ${trAll ? 'bg-acc text-white' : 'bg-surface2 text-ink'}`}>🌐 תרגם הכל</button>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {msgs.map((m, i) => <MsgBubble key={i} m={m} trAll={trAll} />)}
        <div ref={endRef} />
      </div>
      <div className="flex items-center gap-2 p-3 border-t border-line bg-surface pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button onClick={send} className="w-10 h-10 rounded-full bg-acc text-white grid place-items-center shrink-0">➤</button>
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="כתוב הודעה..." className="flex-1 bg-bg border border-line rounded-full px-4 py-2.5 text-sm text-ink outline-none" />
        <button onClick={() => showToast('😀 אימוג׳י')} className="w-9 h-9 rounded-full bg-surface2 grid place-items-center shrink-0">😀</button>
        <button onClick={() => showToast('🎙️ הקלטה')} className="w-9 h-9 rounded-full bg-surface2 grid place-items-center shrink-0">🎙️</button>
      </div>
    </div>
  )
}

export function Profile() {
  const { showToast } = useStore()
  return (
    <div className="pb-4">
      <div className="h-24 bg-gradient-to-tr from-acc/15 to-acc2/15" />
      <div className="px-4 -mt-10">
        <img src={av(12)} className="w-20 h-20 rounded-full object-cover ring-4 ring-surface" />
        <div className="flex items-center gap-2 mt-2">
          <h2 className="text-xl font-extrabold text-ink">משה</h2>
          <span className="inline-flex items-center gap-1 text-[11px] bg-ok/15 text-ok font-bold px-2 py-0.5 rounded-full">✅ 100% אנושי</span>
        </div>
        <div className="text-sub text-sm">ישראל 🇮🇱 · 🗣️ עברית · 🎯 צילום</div>
        <p className="text-ink text-sm mt-2 leading-relaxed">בונה דברים יפים באינטרנט. אוהב אנשים אמיתיים ותוכן שלא מנסה למכור לי כלום. 💙</p>
        <div className="flex gap-6 mt-3">
          <div><b className="text-ink text-lg font-extrabold">48</b><div className="text-xs text-mut">פוסטים</div></div>
          <div><b className="text-ink text-lg font-extrabold">12</b><div className="text-xs text-mut">תחומים</div></div>
          <div className="opacity-50"><b className="text-ink text-lg font-extrabold">∞</b><div className="text-xs text-mut">בלי עוקבים</div></div>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={() => showToast('✏️ עריכת פרופיל')} className="flex-1 bg-acc text-white font-bold rounded-xl py-2.5 text-sm">✏️ ערוך פרופיל</button>
          <button onClick={() => showToast('⚙️ הגדרות')} className="bg-surface2 text-ink font-bold rounded-xl px-4 py-2.5 text-sm">⚙️</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 mt-5 px-1">
        {Array.from({ length: 9 }).map((_, i) => <img key={i} src={img('me' + i)} className="w-full aspect-square object-cover" onClick={() => showToast('הפוסט שלי')} />)}
      </div>
    </div>
  )
}
