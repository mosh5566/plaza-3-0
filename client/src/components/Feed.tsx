import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { POSTS, type Post } from '../lib/seed'
import { useStore } from '../lib/store'
import Icon from './Icon'

const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : '' + n)
const hoursLeft = (mins: number) => Math.max(1, Math.round(48 - mins / 60))

function Verified() {
  return <span className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#1D9BF0] text-white text-[9px] font-extrabold">✓</span>
}

// ===== כפתורי פעולה (משותף) =====
function Action({ id, comments, shares, vertical }: { id: string; comments: number; shares: number; vertical?: boolean }) {
  const { likes, saves, toggleLike, toggleSave, showToast } = useStore()
  const liked = likes[id], saved = saves[id]
  const base = vertical
    ? 'flex flex-col items-center gap-1 text-white'
    : 'flex items-center gap-1.5 text-sub'
  const lbl = vertical ? 'text-[11px] font-bold' : 'text-[13px] font-bold'
  return (
    <div className={vertical ? 'flex flex-col gap-5 items-center' : 'flex items-center justify-between px-1'}>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => toggleLike(id)}>
        <motion.span animate={liked ? { scale: [1, 1.4, 1] } : {}}>
          <Icon name="heart" fill={liked} className={liked ? 'text-bad' : ''} />
        </motion.span>
        <span className={lbl}>{fmt(1240 + (liked ? 1 : 0))}</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => showToast('💬 תגובות — בקרוב')}>
        <Icon name="comment" /><span className={lbl}>{fmt(comments)}</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => {
        if (navigator.share) navigator.share({ title: 'PLAZA', url: location.href }).catch(() => {})
        else showToast('🔗 קישור הועתק')
      }}>
        <Icon name="share" /><span className={lbl}>{fmt(shares)}</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => toggleSave(id)}>
        <Icon name="bookmark" fill={saved} className={saved ? 'text-acc' : ''} />
        {!vertical && <span className={lbl}>שמור</span>}
      </motion.button>
    </div>
  )
}

// ===== כרטיס וידאו immersive (TikTok) =====
function VideoCard({ p }: { p: Post }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  return (
    <div className="relative h-[80vh] max-h-[760px] w-full bg-black overflow-hidden snap-start"
      onClick={() => { setMuted(m => { if (ref.current) ref.current.muted = !m; return !m }) }}>
      <video ref={ref} src={p.video} className="absolute inset-0 w-full h-full object-cover"
        autoPlay muted loop playsInline />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/75 to-transparent" />
      {/* header */}
      <div className="absolute top-0 inset-x-0 p-4 flex items-center gap-2.5 text-white">
        <img src={p.avatar} className="w-9 h-9 rounded-full object-cover ring-2 ring-white/40" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 font-bold text-sm">{p.author}{p.verified && <Verified />}</div>
          <div className="text-[11px] text-white/80">{p.meta}</div>
        </div>
        <span className="text-[11px] bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">⏳ {hoursLeft(p.mins)}ש׳</span>
      </div>
      {/* right actions */}
      <div className="absolute right-3 bottom-24 z-10">
        <Action id={p.id} comments={p.comments} shares={Math.round(p.comments / 3)} vertical />
      </div>
      {/* footer */}
      <div className="absolute bottom-0 inset-x-0 p-4 pr-20 text-white">
        <span className="inline-block text-[11px] bg-white/15 backdrop-blur px-2.5 py-1 rounded-full mb-2">{p.topic}</span>
        <p className="text-sm leading-relaxed drop-shadow">{p.text}</p>
        <div className="flex items-center gap-1.5 mt-2 text-[12px] text-white/85">
          <Icon name="eye" size={14} /> {fmt(p.views)} צופים · {muted ? '🔇 הקש לסאונד' : '🔊'}
        </div>
      </div>
    </div>
  )
}

// ===== גלריית תמונות =====
function Gallery({ images }: { images: string[] }) {
  const n = Math.min(images.length, 4)
  if (n === 1) return <img src={images[0]} className="w-full max-h-[60vh] object-cover" />
  return (
    <div className={`grid gap-0.5 ${n === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
      {images.slice(0, 4).map((m, i) => (
        <div key={i} className={`relative ${n === 3 && i === 0 ? 'col-span-2' : ''}`}>
          <img src={m} className="w-full h-full object-cover aspect-square" />
          {i === 3 && images.length > 4 && (
            <div className="absolute inset-0 bg-black/55 text-white text-2xl font-extrabold grid place-items-center">+{images.length - 4}</div>
          )}
        </div>
      ))}
    </div>
  )
}

// ===== סקר אינטראקטיבי =====
function Poll({ p }: { p: Post }) {
  const { votes, vote } = useStore()
  const voted = votes[p.id] != null
  const total = p.poll!.options.reduce((a, o) => a + o.v, 0)
  return (
    <div className="px-4 pb-3">
      <p className="font-bold text-ink mb-3">{p.poll!.q}</p>
      <div className="space-y-2">
        {p.poll!.options.map((o, i) => {
          const pct = Math.round((o.v / total) * 100)
          const mine = votes[p.id] === i
          return (
            <button key={i} onClick={() => vote(p.id, i)}
              className="relative w-full text-right rounded-xl border border-line overflow-hidden py-2.5 px-3.5 bg-surface2">
              {voted && <motion.div initial={{ width: 0 }} animate={{ width: pct + '%' }}
                className={`absolute inset-y-0 right-0 ${mine ? 'bg-acc/25' : 'bg-line/60'}`} />}
              <div className="relative flex justify-between text-sm font-semibold text-ink">
                <span>{mine && '✓ '}{o.t}</span><span>{voted ? pct + '%' : ''}</span>
              </div>
            </button>
          )
        })}
      </div>
      <div className="text-xs text-mut mt-2">{fmt(total * 90)} הצבעות{voted ? '' : ' · הקש להצביע'}</div>
    </div>
  )
}

// ===== כרטיס רגיל (image/product/job/poll/text) =====
function PostCard({ p }: { p: Post }) {
  const { showToast } = useStore()
  return (
    <div className="bg-surface rounded-2xl shadow-soft overflow-hidden mx-3">
      <div className="flex items-center gap-2.5 p-3.5 pb-2.5">
        <img src={p.avatar} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 font-bold text-sm text-ink">{p.author}{p.verified && <Verified />}</div>
          <div className="text-[11.5px] text-mut">{p.meta} · {p.topic}</div>
        </div>
        <button className="text-mut" onClick={() => showToast('⋯ אפשרויות — בקרוב')}><Icon name="more" /></button>
      </div>
      {p.text && <p className="px-4 pb-3 text-[14.5px] leading-relaxed text-ink whitespace-pre-wrap">{p.text}</p>}

      {p.type === 'image' && p.images && <Gallery images={p.images} />}
      {p.type === 'poll' && <Poll p={p} />}
      {p.type === 'product' && p.product && (
        <div>
          {p.images && <Gallery images={p.images} />}
          <div className="m-3 rounded-xl border border-line p-3.5 bg-surface2">
            <div className="font-bold text-ink">{p.product.title}</div>
            <div className="text-ok font-extrabold text-lg mt-0.5">{p.product.price}</div>
            {p.product.ship && <div className="text-xs text-sub mt-1">🚚 {p.product.ship}</div>}
            <button onClick={() => showToast('💬 פנייה למוכר — בקרוב')}
              className="mt-3 w-full rounded-xl bg-acc text-white font-bold py-2.5 text-sm">💬 צור קשר עם המוכר/ת</button>
          </div>
        </div>
      )}
      {p.type === 'job' && p.job && (
        <div className="m-3 rounded-xl border-2 border-[#1D9BF0]/40 p-3.5">
          <div className="font-bold text-ink">{p.job.title}</div>
          <div className="text-sub text-sm">{p.job.company} · 📍 {p.job.location}</div>
          <div className="text-ok font-bold mt-1">💰 {p.job.salary}</div>
          <button onClick={() => showToast('📥 מועמדות נשלחה')}
            className="mt-3 w-full rounded-xl bg-[#1D9BF0] text-white font-bold py-2.5 text-sm">📥 הגש מועמדות</button>
        </div>
      )}

      <div className="px-3 pb-2 flex items-center gap-1.5 text-[11.5px] text-ok font-semibold">
        <span className="inline-flex items-center gap-1 bg-surface2 px-2 py-1 rounded-lg"><Icon name="eye" size={13} /> {fmt(p.views)} צופים</span>
        <span className="inline-flex items-center gap-1 bg-surface2 text-mut px-2 py-1 rounded-lg">⏳ נעלם בעוד {hoursLeft(p.mins)}ש׳</span>
      </div>
      <div className="px-3.5 py-2 border-t border-line">
        <Action id={p.id} comments={p.comments} shares={Math.round(p.comments / 3)} />
      </div>
    </div>
  )
}

export default function Feed() {
  const passes = useStore((s) => s.passes)
  const filters = useStore((s) => s.filters)
  const hidden = useStore((s) => s.hidden)
  // filters/hidden ב-deps כדי לרענן בעת שינוי
  void filters; void hidden
  const list = POSTS.filter(passes)
  return (
    <div className="flex flex-col gap-3 py-3 pb-4">
      {list.length === 0 && (
        <div className="text-center text-mut py-16 px-8">
          <div className="text-5xl opacity-40">🌫️</div>
          <p className="mt-3 text-sm">אין פוסטים שתואמים לסינון.<br />נסה לשנות את הסינון או "כלול הכל".</p>
        </div>
      )}
      {list.map((p) => (
        <motion.div key={p.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
          {p.type === 'video' ? <VideoCard p={p} /> : <PostCard p={p} />}
        </motion.div>
      ))}
      {list.length > 0 && <div className="text-center text-mut text-sm py-8">הגעת לסוף הכיכר 🌍<br /><span className="text-xs">תוכן חדש נעלם ומופיע כל הזמן</span></div>}
    </div>
  )
}
