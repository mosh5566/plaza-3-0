import { useState, useEffect } from 'react'
import { useStore } from '../lib/store'
import { LANGS, COUNTRIES, TOPICS, PTYPES } from '../lib/seed'
import Sheet from './Sheet'

type Key = 'langs' | 'countries' | 'topics' | 'types'
const SECTIONS: { key: Key; title: string; src: string[][] }[] = [
  { key: 'langs', title: '🗣️ שפה', src: LANGS },
  { key: 'countries', title: '🌍 מדינה', src: COUNTRIES },
  { key: 'topics', title: '📂 קטגוריה', src: TOPICS },
  { key: 'types', title: '📋 סוג פוסט', src: PTYPES },
]

export function FilterSheet() {
  const { modal, setModal, filters, setFilters } = useStore()
  const [draft, setDraft] = useState(filters)
  const [open, setOpen] = useState<Key | null>('langs')
  const isOpen = modal === 'filter'
  useEffect(() => { if (isOpen) setDraft(filters) }, [isOpen])

  const toggle = (k: Key, id: string) =>
    setDraft((d) => ({ ...d, [k]: d[k].includes(id) ? d[k].filter((x) => x !== id) : [...d[k], id] }))
  const all = (k: Key) => setDraft((d) => ({ ...d, [k]: [] }))

  const close = () => setModal(null)
  const apply = () => { setFilters(draft); close() }
  const reset = () => setDraft({ langs: [], countries: [], topics: [], types: [], gender: 'all' })

  return (
    <Sheet open={isOpen} onClose={close} title="🎛️ סינון התוכן"
      footer={<>
        <button onClick={reset} className="px-5 py-3 rounded-xl bg-surface2 text-ink font-bold text-sm">אפס</button>
        <button onClick={apply} className="flex-1 py-3 rounded-xl bg-gradient-to-tr from-acc to-acc2 text-white font-extrabold text-sm shadow-glow">✓ החל סינון</button>
      </>}>
      {/* מגדר */}
      <div className="mb-4">
        <div className="text-xs font-bold text-sub mb-2">👥 למי מיועד</div>
        <div className="flex gap-2">
          {([['all', '👥 הכל'], ['male', '👨 גברים'], ['female', '👩 נשים']] as const).map(([g, l]) => (
            <button key={g} onClick={() => setDraft((d) => ({ ...d, gender: g }))}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition ${draft.gender === g ? 'bg-acc/10 border-acc text-acc' : 'bg-surface border-line text-ink'}`}>{l}</button>
          ))}
        </div>
      </div>
      {SECTIONS.map(({ key, title, src }) => (
        <div key={key} className="mb-2.5 rounded-xl border border-line overflow-hidden">
          <button onClick={() => setOpen(open === key ? null : key)}
            className="w-full flex items-center justify-between px-4 py-3 font-bold text-ink">
            <span>{title}{draft[key].length ? ` (${draft[key].length})` : ''}</span>
            <span className={`transition ${open === key ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {open === key && (
            <div className="px-3 pb-3">
              <button onClick={() => all(key)}
                className={`w-full mb-2 py-2 rounded-lg text-sm font-bold border ${draft[key].length === 0 ? 'bg-acc/10 border-acc text-acc' : 'bg-surface2 border-line text-sub'}`}>🌐 כלול הכל (ברירת מחדל)</button>
              <div className="max-h-52 overflow-y-auto no-scrollbar space-y-1">
                {src.map((it) => {
                  const on = draft[key].includes(it[0])
                  return (
                    <button key={it[0]} onClick={() => toggle(key, it[0])}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm ${on ? 'bg-surface2' : ''}`}>
                      <span className="text-base">{it[2]}</span>
                      <span className="flex-1 text-right text-ink">{it[1]}</span>
                      <span className={`w-5 h-5 rounded-md grid place-items-center text-white text-xs ${on ? 'bg-acc' : 'border-2 border-mut'}`}>{on ? '✓' : ''}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      ))}
    </Sheet>
  )
}

export function ActiveChips() {
  const { filters, setFilters } = useStore()
  const chips: { k: string; id: string; label: string }[] = []
  const find = (src: string[][], id: string) => src.find((x) => x[0] === id)
  filters.langs.forEach((id) => { const it = find(LANGS, id); if (it) chips.push({ k: 'langs', id, label: it[2] + ' ' + it[1] }) })
  filters.countries.forEach((id) => { const it = find(COUNTRIES, id); if (it) chips.push({ k: 'countries', id, label: it[2] + ' ' + it[1] }) })
  filters.topics.forEach((id) => { const it = find(TOPICS, id); if (it) chips.push({ k: 'topics', id, label: it[2] + ' ' + it[1] }) })
  filters.types.forEach((id) => { const it = find(PTYPES, id); if (it) chips.push({ k: 'types', id, label: it[2] + ' ' + it[1] }) })
  if (filters.gender !== 'all') chips.push({ k: 'gender', id: filters.gender, label: filters.gender === 'male' ? '👨 גברים' : '👩 נשים' })
  if (!chips.length) return null
  const remove = (c: { k: string; id: string }) => {
    if (c.k === 'gender') return setFilters({ ...filters, gender: 'all' })
    setFilters({ ...filters, [c.k]: (filters as any)[c.k].filter((x: string) => x !== c.id) })
  }
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2">
      {chips.map((c, i) => (
        <button key={i} onClick={() => remove(c)} className="shrink-0 flex items-center gap-1.5 bg-acc/10 text-acc border border-acc/30 rounded-full px-3 py-1.5 text-xs font-bold">
          {c.label} <span className="text-mut">✕</span>
        </button>
      ))}
    </div>
  )
}
