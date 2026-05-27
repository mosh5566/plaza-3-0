import { useState } from 'react'
import { motion } from 'framer-motion'
import { type Post } from '../lib/seed'
import { useStore, type Comment } from '../lib/store'
import { translate } from '../lib/translate'
import Icon from './Icon'
import Sheet from './Sheet'

const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : '' + n)
const hoursLeft = (mins: number) => Math.max(1, Math.round(48 - mins / 60))
const av = (n: number) => `https://i.pravatar.cc/150?img=${n}`

function Verified() {
  return <span className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#1D9BF0] text-white text-[9px] font-extrabold shrink-0">✓</span>
}

function linkify(t: string) {
  const parts = t.split(/(https?:\/\/[^\s]+|www\.[^\s]+)/g)
  return parts.map((s, i) => /^(https?:\/\/|www\.)/.test(s)
    ? <a key={i} href={s.startsWith('http') ? s : 'https://' + s} target="_blank" rel="noreferrer" className="text-acc underline break-all">{s}</a>
    : <span key={i}>{s}</span>)
}

// ===== כפתורי פעולה =====
function Action({ p, onComment, onShare, vertical }: { p: Post; onComment: () => void; onShare: () => void; vertical?: boolean }) {
  const { likes, saves, toggleLike, toggleSave } = useStore()
  const liked = likes[p.id], saved = saves[p.id]
  const base = vertical ? 'flex flex-col items-center gap-1 text-white' : 'flex items-center gap-1.5 text-sub'
  const lbl = vertical ? 'text-[11px] font-bold' : 'text-[13px] font-bold'
  return (
    <div className={vertical ? 'flex flex-col gap-5 items-center' : 'flex items-center justify-between px-1'}>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => toggleLike(p.id)}>
        <motion.span animate={liked ? { scale: [1, 1.4, 1] } : {}}><Icon name="heart" fill={liked} className={liked ? 'text-bad' : ''} /></motion.span>
        <span className={lbl}>{fmt(p.likes + (liked ? 1 : 0))}</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={onComment}>
        <Icon name="comment" /><span className={lbl}>{fmt(p.comments)}</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={onShare}>
        <Icon name="share" /><span className={lbl}>שתף</span>
      </motion.button>
      <motion.button whileTap={{ scale: 0.8 }} className={base} onClick={() => toggleSave(p.id)}>
        <Icon name="bookmark" fill={saved} className={saved ? 'text-acc' : ''} />{!vertical && <span className={lbl}>שמור</span>}
      </motion.button>
    </div>
  )
}

function Gallery({ images }: { images: string[] }) {
  const n = Math.min(images.length, 4)
  if (n === 1) return <img src={images[0]} className="w-full max-h-[60vh] object-cover" />
  return (
    <div className="grid grid-cols-2 gap-0.5">
      {images.slice(0, 4).map((m, i) => (
        <div key={i} className={`relative ${n === 3 && i === 0 ? 'col-span-2' : ''}`}>
          <img src={m} className="w-full h-full object-cover aspect-square" />
          {i === 3 && images.length > 4 && <div className="absolute inset-0 bg-black/55 text-white text-2xl font-extrabold grid place-items-center">+{images.length - 4}</div>}
        </div>
      ))}
    </div>
  )
}

function Poll({ p }: { p: Post }) {
  const { votes, vote } = useStore()
  const voted = votes[p.id] != null
  const total = p.poll!.options.reduce((a, o) => a + o.v, 0)
  return (
    <div className="px-4 pb-3">
      <p className="font-bold text-ink mb-3">{p.poll!.q}</p>
      <div className="space-y-2">
        {p.poll!.options.map((o, i) => {
          const pct = Math.round((o.v / total) * 100), mine = votes[p.id] === i
          return (
            <button key={i} onClick={() => vote(p.id, i)} className="relative w-full text-right rounded-xl border border-line overflow-hidden py-2.5 px-3.5 bg-surface2">
              {voted && <motion.div initial={{ width: 0 }} animate={{ width: pct + '%' }} className={`absolute inset-y-0 right-0 ${mine ? 'bg-acc/25' : 'bg-line/60'}`} />}
              <div className="relative flex justify-between text-sm font-semibold text-ink"><span>{mine && '✓ '}{o.t}</span><span>{voted ? pct + '%' : ''}</span></div>
            </button>
          )
        })}
      </div>
      <div className="text-xs text-mut mt-2">{fmt(total * 90)} הצבעות{voted ? '' : ' · הקש להצביע'}</div>
    </div>
  )
}

function PostText({ p }: { p: Post }) {
  const [more, setMore] = useState(false)
  const [tr, setTr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  if (!p.text) return null
  const long = p.text.length > 240
  const shown = long && !more ? p.text.slice(0, 240) + '…' : p.text
  const doTr = async () => {
    if (tr) { setTr(null); return }
    setBusy(true)
    const t = await translate(p.text!)
    setBusy(false); setTr(t || 'התרגום נכשל — נסה שוב')
  }
  return (
    <div className="px-4 pb-3">
      <p className="text-[14.5px] leading-relaxed text-ink whitespace-pre-wrap">
        {linkify(shown)}
        {long && <button onClick={() => setMore((m) => !m)} className="text-acc font-bold mr-1">{more ? 'הצג פחות' : 'הצג עוד'}</button>}
      </p>
      <button onClick={doTr} className="text-acc text-[12px] font-bold mt-1.5">{busy ? '⏳ מתרגם...' : tr ? 'הסתר תרגום' : '🌐 תרגם את הפוסט'}</button>
      {tr && <div className="mt-1.5 p-2.5 rounded-lg bg-surface2 text-[13.5px] text-ink">🌐 {tr}</div>}
    </div>
  )
}

function LinkCard({ url }: { url: string }) {
  return (
    <a href={url.startsWith('http') ? url : 'https://' + url} target="_blank" rel="noreferrer"
      className="flex items-center gap-3 mx-3 mb-3 rounded-xl border border-line bg-surface2 p-3">
      <span className="text-xl">🔗</span>
      <div className="min-w-0"><div className="text-[13px] font-bold text-ink">קישור מצורף</div><div className="text-[11px] text-acc truncate">{url}</div></div>
    </a>
  )
}

function VideoCard({ p, onMenu, onComment, onShare }: { p: Post; onMenu: () => void; onComment: () => void; onShare: () => void }) {
  const [muted, setMuted] = useState(true)
  return (
    <div className="relative h-[80vh] max-h-[760px] w-full bg-black overflow-hidden snap-start" onClick={(e) => { const v = (e.currentTarget.querySelector('video') as HTMLVideoElement); if (v) { v.muted = !muted; setMuted(!muted) } }}>
      <video src={p.video} className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/75 to-transparent" />
      <div className="absolute top-0 inset-x-0 p-4 flex items-center gap-2.5 text-white">
        <img src={p.avatar} className="w-9 h-9 rounded-full object-cover ring-2 ring-white/40" />
        <div className="flex-1 min-w-0"><div className="flex items-center gap-1.5 font-bold text-sm">{p.author}{p.verified && <Verified />}</div><div className="text-[11px] text-white/80">{p.meta}</div></div>
        <span className="text-[11px] bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">⏳ {hoursLeft(p.mins)}ש׳</span>
        <button onClick={(e) => { e.stopPropagation(); onMenu() }} className="text-white text-xl">⋯</button>
      </div>
      <div className="absolute right-3 bottom-24 z-10" onClick={(e) => e.stopPropagation()}><Action p={p} onComment={onComment} onShare={onShare} vertical /></div>
      <div className="absolute bottom-0 inset-x-0 p-4 pr-20 text-white">
        <span className="inline-block text-[11px] bg-white/15 backdrop-blur px-2.5 py-1 rounded-full mb-2">{p.topic}</span>
        <p className="text-sm leading-relaxed drop-shadow">{p.text}</p>
        <div className="flex items-center gap-1.5 mt-2 text-[12px] text-white/85"><Icon name="eye" size={14} /> {fmt(p.views)} צופים · {muted ? '🔇 הקש לסאונד' : '🔊'}</div>
      </div>
    </div>
  )
}

function PostCard({ p, onMenu, onComment, onShare }: { p: Post; onMenu: () => void; onComment: () => void; onShare: () => void }) {
  const { showToast } = useStore()
  return (
    <div className="bg-surface rounded-2xl shadow-soft overflow-hidden mx-3">
      <div className="flex items-center gap-2.5 p-3.5 pb-2.5">
        <img src={p.avatar} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0"><div className="flex items-center gap-1.5 font-bold text-sm text-ink">{p.author}{p.verified && <Verified />}</div><div className="text-[11.5px] text-mut">{p.meta} · {p.topic}{p.gender === 'male' ? ' · 👨' : p.gender === 'female' ? ' · 👩' : ''}</div></div>
        <button className="text-mut" onClick={onMenu}><Icon name="more" /></button>
      </div>
      <PostText p={p} />
      {p.type === 'image' && p.images && <Gallery images={p.images} />}
      {p.type === 'poll' && <Poll p={p} />}
      {p.type === 'product' && p.product && (
        <div>{p.images && <Gallery images={p.images} />}
          <div className="m-3 rounded-xl border border-line p-3.5 bg-surface2">
            <div className="font-bold text-ink">{p.product.title}</div>
            <div className="text-ok font-extrabold text-lg mt-0.5">{p.product.price}</div>
            {p.product.ship && <div className="text-xs text-sub mt-1">🚚 {p.product.ship}</div>}
            <button onClick={() => showToast('💬 פנייה למוכר — פותח צ׳אט')} className="mt-3 w-full rounded-xl bg-acc text-white font-bold py-2.5 text-sm">💬 צור קשר עם המוכר/ת</button>
          </div></div>
      )}
      {p.type === 'job' && p.job && (
        <div className="m-3 rounded-xl border-2 border-[#1D9BF0]/40 p-3.5">
          <div className="font-bold text-ink">{p.job.title}</div>
          <div className="text-sub text-sm">{p.job.company} · 📍 {p.job.location}</div>
          <div className="text-ok font-bold mt-1">💰 {p.job.salary}</div>
          <button onClick={() => showToast('📥 המועמדות נשלחה')} className="mt-3 w-full rounded-xl bg-[#1D9BF0] text-white font-bold py-2.5 text-sm">📥 הגש מועמדות</button>
        </div>
      )}
      {p.link && <LinkCard url={p.link} />}
      <div className="px-3 pb-2 flex items-center gap-1.5 text-[11.5px] text-ok font-semibold">
        <span className="inline-flex items-center gap-1 bg-surface2 px-2 py-1 rounded-lg"><Icon name="eye" size={13} /> {fmt(p.views)} צופים</span>
        <span className="inline-flex items-center gap-1 bg-surface2 text-mut px-2 py-1 rounded-lg">⏳ נעלם בעוד {hoursLeft(p.mins)}ש׳</span>
      </div>
      <div className="px-3.5 py-2 border-t border-line"><Action p={p} onComment={onComment} onShare={onShare} /></div>
    </div>
  )
}

// ===== Sheets =====
function MenuSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  const { updatePost, deletePost, hide, toggleSave, toggleNotif, showToast } = useStore()
  const [edit, setEdit] = useState<string | null>(null)
  const mine = post.mine
  const url = location.origin + '/?post=' + post.id
  const Item = ({ icon, label, danger, onClick }: any) => (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-1 py-3.5 text-[15px]"><span className="text-xl w-6 text-center">{icon}</span><span className={danger ? 'text-bad font-semibold' : 'text-ink'}>{label}</span><span className="mr-auto text-mut">›</span></button>
  )
  return (
    <Sheet open onClose={onClose} title={post.author}
      footer={edit != null ? <>
        <button onClick={onClose} className="px-5 py-3 rounded-xl bg-surface2 text-ink font-bold text-sm">ביטול</button>
        <button onClick={() => { updatePost(post.id, edit); onClose() }} className="flex-1 py-3 rounded-xl bg-acc text-white font-bold text-sm">שמור</button>
      </> : undefined}>
      {edit != null ? (
        <textarea value={edit} onChange={(e) => setEdit(e.target.value)} className="w-full h-36 rounded-xl border border-line p-3 text-ink bg-bg outline-none" />
      ) : mine ? (
        <>
          <Item icon="✏️" label="ערוך פוסט" onClick={() => setEdit(post.text || '')} />
          <Item icon="📋" label="העתק טקסט" onClick={() => { navigator.clipboard?.writeText(post.text || ''); showToast('📋 הטקסט הועתק'); onClose() }} />
          <Item icon="🔗" label="העתק קישור" onClick={() => { navigator.clipboard?.writeText(url); showToast('🔗 הקישור הועתק'); onClose() }} />
          <Item icon="🔔" label="התראות על תגובות" onClick={() => { toggleNotif(post.id); onClose() }} />
          <Item icon="🗑️" label="מחק פוסט" danger onClick={() => { deletePost(post.id); onClose() }} />
        </>
      ) : (
        <>
          <Item icon="🔖" label="שמור פוסט" onClick={() => { toggleSave(post.id); onClose() }} />
          <Item icon="🔔" label="הפעל התראות" onClick={() => { toggleNotif(post.id); onClose() }} />
          <Item icon="🔗" label="העתק קישור" onClick={() => { navigator.clipboard?.writeText(url); showToast('🔗 הקישור הועתק'); onClose() }} />
          <Item icon="🙈" label="הסתר פוסט" onClick={() => { hide(post.id); onClose() }} />
          <Item icon="⚠️" label="דווח על הפוסט" danger onClick={() => { showToast('✅ הדיווח נשלח — תודה'); onClose() }} />
          <Item icon="🚫" label={'חסום את ' + post.author} danger onClick={() => { hide(post.id); showToast('🚫 ' + post.author + ' נחסם'); onClose() }} />
        </>
      )}
    </Sheet>
  )
}

function CommentsSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  const { comments, addComment } = useStore()
  const list = comments[post.id] || []
  const [text, setText] = useState('')
  const [reply, setReply] = useState<string | null>(null)
  const send = () => {
    if (!text.trim()) return
    addComment(post.id, { id: 'm' + Date.now(), name: 'משה (אתה)', avatar: av(12), text: text.trim(), when: 'עכשיו', mine: true, replyTo: reply || undefined })
    setText(''); setReply(null)
  }
  return (
    <Sheet open onClose={onClose} title={`💬 תגובות (${list.length})`}
      footer={<div className="flex-1 flex items-center gap-2">
        <button onClick={send} className="w-10 h-10 rounded-full bg-acc text-white grid place-items-center shrink-0">➤</button>
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={reply ? `תגובה ל${reply}...` : 'הגב...'} className="flex-1 bg-bg border border-line rounded-full px-4 py-2.5 text-sm text-ink outline-none" />
      </div>}>
      {list.length === 0 && <div className="text-center text-mut py-10 text-sm">היה הראשון להגיב ✍️</div>}
      <div className="space-y-3.5">
        {list.map((c: Comment) => (
          <div key={c.id} className="flex gap-2.5">
            <img src={c.avatar} className="w-8 h-8 rounded-full object-cover" />
            <div className="flex-1">
              {c.replyTo && <div className="text-[10px] text-mut">↩ בתגובה ל{c.replyTo}</div>}
              <div className="bg-surface2 rounded-2xl rounded-tr-md px-3 py-2"><b className="text-[12px] text-ink">{c.name}</b><div className="text-[13.5px] text-ink">{c.text}</div></div>
              <div className="flex gap-3 mt-1 px-1 text-[11px] text-mut"><span>{c.when}</span><button onClick={() => setReply(c.name)} className="font-bold text-acc">הגב</button></div>
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function ShareSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  const { showToast } = useStore()
  const url = location.origin + '/?post=' + post.id
  const enc = encodeURIComponent(url), txt = encodeURIComponent((post.text || 'פוסט בפלאזה') + ' ')
  const opts: [string, string, () => void][] = [
    ['🔗', 'העתק קישור', () => { navigator.clipboard?.writeText(url); showToast('🔗 הקישור הועתק') }],
    ['🟢', 'WhatsApp', () => window.open(`https://wa.me/?text=${txt}${enc}`, '_blank')],
    ['✈️', 'Telegram', () => window.open(`https://t.me/share/url?url=${enc}&text=${txt}`, '_blank')],
    ['🐦', 'X', () => window.open(`https://twitter.com/intent/tweet?text=${txt}${enc}`, '_blank')],
    ['📘', 'Facebook', () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${enc}`, '_blank')],
    ['📧', 'מייל', () => window.open(`mailto:?body=${txt}${enc}`)],
  ]
  return (
    <Sheet open onClose={onClose} title="↗️ שתף">
      <div className="grid grid-cols-4 gap-4">
        {opts.map(([e, l, fn]) => (
          <button key={l} onClick={() => { fn(); }} className="flex flex-col items-center gap-1.5">
            <span className="w-12 h-12 rounded-2xl bg-surface2 grid place-items-center text-2xl">{e}</span>
            <span className="text-[11px] text-ink">{l}</span>
          </button>
        ))}
      </div>
    </Sheet>
  )
}

export default function Feed() {
  const posts = useStore((s) => s.posts)
  const passes = useStore((s) => s.passes)
  const filters = useStore((s) => s.filters); const hidden = useStore((s) => s.hidden)
  void filters; void hidden
  const [menu, setMenu] = useState<Post | null>(null)
  const [com, setCom] = useState<Post | null>(null)
  const [shr, setShr] = useState<Post | null>(null)
  const list = posts.filter(passes)
  return (
    <div className="flex flex-col gap-3 py-3 pb-4">
      {list.length === 0 && (
        <div className="text-center text-mut py-16 px-8"><div className="text-5xl opacity-40">🌫️</div><p className="mt-3 text-sm">אין פוסטים שתואמים לסינון.<br />נסה לשנות או "כלול הכל".</p></div>
      )}
      {list.map((p) => (
        <motion.div key={p.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
          {p.type === 'video'
            ? <VideoCard p={p} onMenu={() => setMenu(p)} onComment={() => setCom(p)} onShare={() => setShr(p)} />
            : <PostCard p={p} onMenu={() => setMenu(p)} onComment={() => setCom(p)} onShare={() => setShr(p)} />}
        </motion.div>
      ))}
      {list.length > 0 && <div className="text-center text-mut text-sm py-8">הגעת לסוף הכיכר 🌍<br /><span className="text-xs">תוכן חדש נעלם ומופיע כל הזמן</span></div>}
      {menu && <MenuSheet post={menu} onClose={() => setMenu(null)} />}
      {com && <CommentsSheet post={com} onClose={() => setCom(null)} />}
      {shr && <ShareSheet post={shr} onClose={() => setShr(null)} />}
    </div>
  )
}
