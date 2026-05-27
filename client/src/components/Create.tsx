import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../lib/store'
import { TOPICS, type Post, type PostType } from '../lib/seed'

const TYPES: [PostType | 'audio' | 'location' | 'file', string, string][] = [
  ['text', 'טקסט', '📝'], ['image', 'תמונה', '📷'], ['video', 'וידאו', '🎥'],
  ['audio', 'הקלטה', '🎙️'], ['location', 'מיקום', '📍'], ['poll', 'סקר', '📊'],
  ['file', 'קובץ', '📎'], ['job', 'דרושים', '💼'], ['product', 'מוצר למכירה', '🏷️'],
]
const EMOJIS = '😀 😂 🥰 😍 😎 🤔 🙌 👏 🔥 💯 ❤️ 🎉 🌍 ✨ 🚀 💙 🙏 👍 😢 😡 🥳 🤝 💪 👀 ✅ 🎬 📸 🎵 🍕 ⚽ ✈️ 🚗'.split(' ')

export default function Create() {
  const { setCreating, addPost, showToast } = useStore()
  const [type, setType] = useState<string | null>(null)
  const [label, setLabel] = useState(''); const [emoji, setEmoji] = useState('📝')
  const [text, setText] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [video, setVideo] = useState('')
  const [fileName, setFileName] = useState('')
  const [audio, setAudio] = useState(''); const [recording, setRecording] = useState(false); const [secs, setSecs] = useState(0)
  const [loc, setLoc] = useState('')
  const [pollOpts, setPollOpts] = useState(['', '', '', ''])
  const [pTitle, setPTitle] = useState(''); const [pPrice, setPPrice] = useState('')
  const [jT, setJT] = useState(''); const [jC, setJC] = useState(''); const [jLoc, setJLoc] = useState(''); const [jSal, setJSal] = useState('')
  const [link, setLink] = useState('')
  const [topic, setTopic] = useState('community')
  const [gender, setGender] = useState<'all' | 'male' | 'female'>('all')
  const [exp, setExp] = useState(24)
  const [showEmoji, setShowEmoji] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const recRef = useRef<MediaRecorder | null>(null); const timerRef = useRef<any>(null)

  const pick = (t: string, l: string, e: string) => {
    setType(t); setLabel(l); setEmoji(e)
    if (t === 'image' || t === 'video' || t === 'file') setTimeout(() => openFile(t), 100)
    if (t === 'location') locate()
  }
  const openFile = (t: string) => {
    const inp = fileRef.current!; inp.value = ''
    inp.accept = t === 'image' ? 'image/*' : t === 'video' ? 'video/*' : '*/*'
    inp.multiple = t === 'image'
    inp.onchange = () => {
      const files = Array.from(inp.files || [])
      if (!files.length) return
      if (t === 'image') setImages((im) => [...im, ...files.map((f) => URL.createObjectURL(f))])
      else if (t === 'video') setVideo(URL.createObjectURL(files[0]))
      else setFileName(files[0].name)
    }
    inp.click()
  }
  const locate = () => {
    if (!navigator.geolocation) { setLoc('המיקום שלי'); return }
    showToast('📍 מבקש מיקום...')
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude: la, longitude: lo } = pos.coords
      try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${la}&lon=${lo}&format=json`); const j = await r.json(); setLoc(j.display_name?.split(',').slice(0, 2).join(',') || `${la.toFixed(3)}, ${lo.toFixed(3)}`) }
      catch { setLoc(`${la.toFixed(3)}, ${lo.toFixed(3)}`) }
    }, () => setLoc('הקלד כתובת ידנית'))
  }
  const recToggle = async () => {
    if (recording) { recRef.current?.stop(); return }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream); const chunks: Blob[] = []
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data)
      mr.onstop = () => { setAudio(URL.createObjectURL(new Blob(chunks))); stream.getTracks().forEach((t) => t.stop()); clearInterval(timerRef.current); setRecording(false) }
      mr.start(); recRef.current = mr; setRecording(true); setSecs(0)
      timerRef.current = setInterval(() => setSecs((s) => s + 1), 1000)
    } catch { showToast('🎙️ אין הרשאת מיקרופון') }
  }

  const publish = () => {
    if ((type === 'text' || type === 'poll') && !text.trim()) return showToast('✏️ כתוב משהו')
    if (type === 'image' && !images.length) return showToast('📷 הוסף תמונה')
    if (type === 'video' && !video) return showToast('🎥 בחר סרטון')
    if (type === 'poll' && pollOpts.filter(Boolean).length < 2) return showToast('📊 לפחות 2 אפשרויות')
    const t = TOPICS.find((x) => x[0] === topic)
    const base: Post = {
      id: 'u' + Date.now(), type: (type === 'audio' || type === 'location' || type === 'file' ? 'text' : type) as PostType,
      author: 'משה', avatar: 'https://i.pravatar.cc/150?img=12', verified: true, mine: true,
      meta: '🇮🇱 עברית · עכשיו', topic: (t ? t[2] + ' ' + t[1] : '🤝 קהילה'), topicId: topic, lang: 'he', country: 'IL', gender,
      text: text + (loc ? `\n📍 ${loc}` : '') + (fileName ? `\n📎 ${fileName}` : ''), link: link || undefined,
      likes: 0, comments: 0, views: 1, mins: exp === 48 ? 0 : 1440,
    }
    if (type === 'image') base.images = images
    if (type === 'video') { base.type = 'video'; base.video = video }
    if (type === 'poll') { base.type = 'poll'; base.poll = { q: text, options: pollOpts.filter(Boolean).map((o) => ({ t: o, v: 0 })) } }
    if (type === 'product') { base.type = 'product'; base.images = images; base.product = { title: pTitle || 'מוצר', price: pPrice || '₪—' } }
    if (type === 'job') { base.type = 'job'; base.job = { title: jT || 'משרה', company: jC, location: jLoc || 'מרחוק', salary: jSal || '—' } }
    addPost(base); setCreating(false)
  }

  return (
    <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      className="absolute inset-0 z-[55] bg-bg flex flex-col">
      <input ref={fileRef} type="file" className="hidden" />
      <div className="flex items-center justify-between px-4 h-14 border-b border-line bg-surface">
        <button onClick={() => (type ? setType(null) : setCreating(false))} className="text-ink font-bold text-sm">{type ? '→ חזרה' : '✕ סגור'}</button>
        <b className="text-ink">{type ? `${emoji} ${label}` : '➕ פוסט חדש'}</b>
        {type ? <button onClick={publish} className="bg-acc text-white font-extrabold rounded-xl px-4 py-2 text-sm">פרסם 🚀</button> : <span className="w-12" />}
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        {!type ? (
          <>
            <p className="text-sub text-sm mb-4">בחר סוג פוסט — מה שתעלה ייעלם תוך 24-48 שעות 🌍</p>
            <div className="grid grid-cols-3 gap-3">
              {TYPES.map(([t, l, e]) => (
                <motion.button key={t} whileTap={{ scale: 0.95 }} onClick={() => pick(t, l, e)}
                  className="bg-surface rounded-2xl shadow-soft py-6 flex flex-col items-center gap-2">
                  <span className="text-3xl">{e}</span><span className="font-bold text-ink text-sm">{l}</span>
                </motion.button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {/* תצוגה מקדימה של מדיה */}
            {images.length > 0 && <div className="flex gap-2 flex-wrap">{images.map((m, i) => <div key={i} className="relative"><img src={m} className="w-20 h-20 rounded-xl object-cover" /><button onClick={() => setImages(images.filter((_, x) => x !== i))} className="absolute -top-1.5 -right-1.5 bg-bad text-white w-5 h-5 rounded-full text-xs">✕</button></div>)}<button onClick={() => openFile('image')} className="w-20 h-20 rounded-xl border-2 border-dashed border-line text-mut text-2xl">＋</button></div>}
            {video && <video src={video} controls className="w-full rounded-xl max-h-60" />}
            {fileName && <div className="flex items-center gap-2 bg-surface2 rounded-xl p-3"><span className="text-2xl">📎</span><span className="text-sm text-ink truncate">{fileName}</span></div>}

            {/* טקסט + אימוג'י */}
            <div className="relative">
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={type === 'poll' ? 'מה השאלה?' : 'מה אתה משתף? ספר בהרחבה...'} className="w-full h-28 rounded-2xl border border-line bg-surface p-3.5 text-ink outline-none resize-none" />
              <button onClick={() => setShowEmoji((v) => !v)} className="absolute bottom-3 left-3 text-xl">😀</button>
            </div>
            {showEmoji && <div className="flex flex-wrap gap-1.5 bg-surface2 rounded-xl p-2">{EMOJIS.map((e) => <button key={e} onClick={() => setText((t) => t + e)} className="text-2xl">{e}</button>)}</div>}

            {/* שדות לפי סוג */}
            {type === 'poll' && pollOpts.map((o, i) => <input key={i} value={o} onChange={(e) => setPollOpts((p) => p.map((x, ix) => ix === i ? e.target.value : x))} placeholder={`אפשרות ${i + 1}${i > 1 ? ' (לא חובה)' : ''}`} className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />)}
            {type === 'product' && <>
              <input value={pTitle} onChange={(e) => setPTitle(e.target.value)} placeholder="כותרת המוצר (תצוגה מקדימה)" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              <input value={pPrice} onChange={(e) => setPPrice(e.target.value)} placeholder="מחיר ₪" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              {!images.length && <button onClick={() => openFile('image')} className="w-full rounded-xl border-2 border-dashed border-line text-mut py-3">📷 הוסף תמונות</button>}
            </>}
            {type === 'job' && <>
              <input value={jT} onChange={(e) => setJT(e.target.value)} placeholder="כותרת המשרה" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              <input value={jC} onChange={(e) => setJC(e.target.value)} placeholder="שם החברה" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              <input value={jLoc} onChange={(e) => setJLoc(e.target.value)} placeholder="מיקום / מרחוק" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              <input value={jSal} onChange={(e) => setJSal(e.target.value)} placeholder="טווח שכר" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
            </>}
            {type === 'audio' && <div className="text-center bg-surface2 rounded-2xl p-5">
              <button onClick={recToggle} className={`w-16 h-16 rounded-full grid place-items-center text-2xl ${recording ? 'bg-bad text-white animate-pulse' : 'bg-acc text-white'}`}>{recording ? '■' : '🎙️'}</button>
              <div className="text-sm text-sub mt-2">{recording ? `🔴 מקליט... ${secs}s — הקש לעצור` : audio ? `✓ הוקלט (${secs}s)` : 'הקש להקלטה'}</div>
              {audio && <audio src={audio} controls className="w-full mt-3" />}
            </div>}
            {type === 'location' && <div className="bg-surface2 rounded-2xl p-4">
              <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="שם המקום / כתובת" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />
              <button onClick={locate} className="mt-2 text-acc font-bold text-sm">📍 אתר אותי אוטומטית</button>
            </div>}

            <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="🔗 קישור (לא חובה)" className="w-full rounded-xl border border-line bg-surface p-3 text-ink outline-none" />

            {/* נושא */}
            <div><div className="text-xs font-bold text-sub mb-1.5">🏷️ נושא</div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">{TOPICS.map((t) => <button key={t[0]} onClick={() => setTopic(t[0])} className={`shrink-0 px-3 py-2 rounded-full text-sm font-semibold border ${topic === t[0] ? 'bg-acc/10 border-acc text-acc' : 'bg-surface border-line text-ink'}`}>{t[2]} {t[1]}</button>)}</div></div>
            {/* מגדר */}
            <div><div className="text-xs font-bold text-sub mb-1.5">👥 למי מיועד</div>
              <div className="flex gap-2">{([['all', '👥 לכולם'], ['male', '👨 גברים'], ['female', '👩 נשים']] as const).map(([g, l]) => <button key={g} onClick={() => setGender(g)} className={`flex-1 py-2.5 rounded-xl text-sm font-bold border ${gender === g ? 'bg-acc/10 border-acc text-acc' : 'bg-surface border-line text-ink'}`}>{l}</button>)}</div></div>
            {/* תזמון */}
            <div><div className="text-xs font-bold text-sub mb-1.5">⏳ מתי נעלם</div>
              <div className="flex gap-2">{[24, 48].map((h) => <button key={h} onClick={() => setExp(h)} className={`flex-1 py-2.5 rounded-xl text-sm font-bold border ${exp === h ? 'bg-acc/10 border-acc text-acc' : 'bg-surface border-line text-ink'}`}>{h} שעות</button>)}</div></div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
