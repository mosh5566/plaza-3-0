// תרגום אוטומטי אמיתי דרך MyMemory (חינמי, ללא מפתח) — כמו בפלאזה 2.0
function detect(t: string): string {
  if (/[֐-׿]/.test(t)) return 'he'
  if (/[؀-ۿ]/.test(t)) return 'ar'
  if (/[Ѐ-ӿ]/.test(t)) return 'ru'
  if (/[぀-ヿ一-鿿]/.test(t)) return 'ja'
  return 'en'
}
export async function translate(text: string): Promise<string | null> {
  const src = detect(text)
  const to = src === 'he' ? 'en' : 'he'
  try {
    const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 480))}&langpair=${src}|${to}`)
    const j = await r.json()
    const t = j?.responseData?.translatedText
    if (t && !/mymemory warning|invalid/i.test(t) && t !== text) return t
  } catch { /* ignore */ }
  return null
}
