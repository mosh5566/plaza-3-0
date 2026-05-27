import { motion } from 'framer-motion'
import { useStore } from '../lib/store'
import Icon from './Icon'

const av = (n: number) => `https://i.pravatar.cc/150?img=${n}`
const img = (s: string) => `https://picsum.photos/seed/${s}/300/300`

const TRENDING = ['🌍 חדשות עולם', '⚽ ספורט', '🎵 מוזיקה', '💻 טכנולוגיה', '🍕 אוכל', '✈️ טיולים', '🎨 אמנות', '💼 דרושים', '🚗 רכב', '🧠 בריאות']

export function Search() {
  const { showToast } = useStore()
  return (
    <div className="p-4 space-y-5">
      <div className="flex items-center gap-2 bg-surface2 rounded-2xl px-4 py-3">
        <Icon name="search" size={18} className="text-mut" />
        <input placeholder="חפש נושא, מקום, אנשים..." className="flex-1 bg-transparent outline-none text-ink text-sm" />
      </div>
      <div>
        <h3 className="font-extrabold text-ink mb-3">🔥 טרנדים עכשיו</h3>
        <div className="flex flex-wrap gap-2">
          {TRENDING.map((t) => (
            <button key={t} onClick={() => showToast(t)} className="bg-surface border border-line rounded-full px-3.5 py-2 text-sm font-semibold text-ink active:scale-95 transition">{t}</button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-extrabold text-ink mb-3">📸 גלה</h3>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <img key={i} src={img('disc' + i)} className="w-full aspect-square object-cover rounded-lg" onClick={() => showToast('פתח פוסט')} />
          ))}
        </div>
      </div>
    </div>
  )
}

const ROOMS = [
  { t: '🎙️ בוקר טוב עולם', host: 'נועה', n: 1240, live: true, lang: '🇮🇱→🌍 תרגום חי' },
  { t: '💻 עתיד ה-AI', host: 'TechFlow', n: 870, live: true, lang: '🇺🇸 English' },
  { t: '🎵 Jam Session', host: 'Nina', n: 540, live: true, lang: '🇸🇪 Svenska' },
  { t: '⚽ ניתוח המשחק', host: 'Carlos', n: 2100, live: true, lang: '🇧🇷 Português' },
  { t: '🧘 מדיטציה משותפת', host: 'מאיה', n: 320, video: true, lang: '🇮🇱 עברית' },
]

export function Live() {
  const { showToast } = useStore()
  return (
    <div className="p-4 space-y-4">
      <div className="rounded-2xl bg-gradient-to-tr from-acc to-acc2 text-white p-5 shadow-glow">
        <div className="text-2xl font-extrabold">🎙️ PLAZA Live</div>
        <p className="text-white/90 text-sm mt-1">חדרים חיים עם <b>תרגום בזמן אמת</b> — דבר בשפה שלך, כולם מבינים. אודיו ווידאו.</p>
        <button onClick={() => showToast('🔴 פתיחת שידור — בקרוב')} className="mt-3 bg-white text-acc font-extrabold rounded-xl px-4 py-2.5 text-sm">🔴 פתח שידור חי</button>
      </div>
      <h3 className="font-extrabold text-ink">חדרים חיים עכשיו</h3>
      <div className="space-y-3">
        {ROOMS.map((r, i) => (
          <motion.button key={i} whileTap={{ scale: 0.98 }} onClick={() => showToast(`מצטרף ל"${r.t}"`)}
            className="w-full text-right bg-surface rounded-2xl shadow-soft p-4 flex items-center gap-3">
            <div className="relative">
              <img src={av(i + 5)} className="w-12 h-12 rounded-full object-cover" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-extrabold bg-bad text-white px-1.5 rounded">{r.video ? 'וידאו' : 'LIVE'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-ink">{r.t}</div>
              <div className="text-xs text-sub mt-0.5">{r.host} · {r.lang}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-ok font-bold text-sm"><span className="w-2 h-2 rounded-full bg-ok inline-block" />{(r.n / 1000).toFixed(1)}K</div>
              <div className="text-[10px] text-mut">מאזינים</div>
            </div>
          </motion.button>
        ))}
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
        {Array.from({ length: 9 }).map((_, i) => (
          <img key={i} src={img('me' + i)} className="w-full aspect-square object-cover" onClick={() => showToast('הפוסט שלי')} />
        ))}
      </div>
    </div>
  )
}
