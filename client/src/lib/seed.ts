// ===== תוכן אמיתי לפלאזה 3.0 (מדיה אמיתית מ-CDN ציבורי) =====
export type PostType = 'video' | 'image' | 'product' | 'job' | 'poll' | 'text'

export interface Post {
  id: string
  type: PostType
  author: string
  avatar: string
  verified?: boolean
  meta: string
  topic: string          // תווית תצוגה
  topicId: string        // לסינון
  lang: string           // לסינון
  country: string        // לסינון
  gender: 'all' | 'male' | 'female'
  text?: string
  video?: string
  images?: string[]
  product?: { title: string; price: string; ship?: string }
  job?: { title: string; company: string; location: string; salary: string }
  poll?: { q: string; options: { t: string; v: number }[] }
  likes: number
  comments: number
  views: number
  mins: number
  mine?: boolean
  link?: string
}

const vid = (n: string) => `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/${n}.mp4`
const img = (seed: string, w = 600, h = 800) => `https://picsum.photos/seed/${seed}/${w}/${h}`
const av = (n: number) => `https://i.pravatar.cc/150?img=${n}`

// ===== רשימות סינון =====
export const LANGS = [['he', 'עברית', '🇮🇱'], ['en', 'English', '🇺🇸'], ['ar', 'العربية', '🇸🇦'], ['es', 'Español', '🇪🇸'], ['fr', 'Français', '🇫🇷'], ['ru', 'Русский', '🇷🇺'], ['de', 'Deutsch', '🇩🇪'], ['pt', 'Português', '🇧🇷'], ['ja', '日本語', '🇯🇵'], ['zh', '中文', '🇨🇳'], ['hi', 'हिन्दी', '🇮🇳'], ['tr', 'Türkçe', '🇹🇷']]
export const COUNTRIES = [['IL', 'ישראל', '🇮🇱'], ['US', 'ארה"ב', '🇺🇸'], ['GB', 'בריטניה', '🇬🇧'], ['DE', 'גרמניה', '🇩🇪'], ['FR', 'צרפת', '🇫🇷'], ['ES', 'ספרד', '🇪🇸'], ['IT', 'איטליה', '🇮🇹'], ['BR', 'ברזיל', '🇧🇷'], ['JP', 'יפן', '🇯🇵'], ['EG', 'מצרים', '🇪🇬'], ['RU', 'רוסיה', '🇷🇺'], ['IN', 'הודו', '🇮🇳']]
export const TOPICS = [['nature', 'טבע', '🌅'], ['photo', 'צילום', '📸'], ['community', 'קהילה', '🤝'], ['travel', 'טיולים', '✈️'], ['sale', 'למכירה', '🏷️'], ['thoughts', 'מחשבות', '💭'], ['video', 'וידאו', '🎬'], ['jobs', 'דרושים', '💼'], ['food', 'אוכל', '🍕'], ['sports', 'ספורט', '⚽'], ['health', 'בריאות', '🧠'], ['cars', 'רכב', '🚗'], ['tech', 'טכנולוגיה', '💻'], ['music', 'מוזיקה', '🎵'], ['art', 'אמנות', '🎨']]
export const PTYPES = [['text', 'טקסט', '📝'], ['image', 'תמונה', '📷'], ['video', 'וידאו', '🎥'], ['poll', 'סקר', '📊'], ['product', 'מוצר', '🏷️'], ['job', 'דרושים', '💼']]

export const POSTS: Post[] = [
  { id: 'p1', type: 'video', author: 'נועה', avatar: av(5), verified: true, meta: '🇮🇱 עברית · לפני 4 דק׳', topic: '🌅 טבע', topicId: 'nature', lang: 'he', country: 'IL', gender: 'all', text: 'הזריחה הבוקר מעל הים הייתה מטורפת 🌊 מי עוד ער?', video: vid('ForBiggerJoyrides'), likes: 2147, comments: 340, views: 18200, mins: 142 },
  { id: 'p2', type: 'image', author: 'Diego', avatar: av(13), meta: '🇪🇸 Español · 11 min', topic: '📸 צילום', topicId: 'photo', lang: 'es', country: 'ES', gender: 'all', text: 'Las calles de Madrid esta noche 🌃 (רחובות מדריד הלילה)', images: [img('madrid1'), img('madrid2'), img('madrid3'), img('madrid4')], likes: 5829, comments: 912, views: 44100, mins: 300 },
  { id: 'p3', type: 'poll', author: 'אריאל', avatar: av(33), verified: true, meta: '🇮🇱 עברית · לפני 50 דק׳', topic: '🤝 קהילה', topicId: 'community', lang: 'he', country: 'IL', gender: 'all', poll: { q: 'מה גורם לכם להישאר באפליקציה יותר מדי זמן?', options: [{ t: 'תוכן שנעלם (FOMO)', v: 58 }, { t: 'אנשים אמיתיים בזמן אמת', v: 31 }, { t: 'אלגוריתם ממכר', v: 11 }] }, likes: 8401, comments: 2304, views: 91200, mins: 34 },
  { id: 'p4', type: 'video', author: 'Mei', avatar: av(26), meta: '🇯🇵 日本語 · 22 min', topic: '✈️ טיולים', topicId: 'travel', lang: 'ja', country: 'JP', gender: 'all', text: '渋谷の朝 — בוקר בשיבויה. 30 שניות שתופסות הכל 🗼', video: vid('ForBiggerBlazes'), likes: 14200, comments: 3110, views: 220400, mins: 88 },
  { id: 'p5', type: 'product', author: 'Lena Audio', avatar: av(20), verified: true, meta: '🇩🇪 Deutsch · 9 min', topic: '🏷️ למכירה', topicId: 'sale', lang: 'de', country: 'DE', gender: 'all', text: 'אוזניות אלחוטיות כמו חדשות, משלוח לכל העולם 🌍', images: [img('headphones', 600, 600), img('audio2', 600, 600)], product: { title: 'Sony WH-1000XM5', price: '₪690', ship: 'משלוח עולמי 🌍' }, likes: 734, comments: 96, views: 8800, mins: 240 },
  { id: 'p6', type: 'text', author: 'מאיה', avatar: av(44), meta: '🇮🇱 עברית · לפני 8 דק׳', topic: '💭 מחשבות', topicId: 'thoughts', lang: 'he', country: 'IL', gender: 'female', text: 'הדבר הכי יפה ברשת בלי עוקבים — אף אחד לא מנסה להרשים אף אחד. פשוט אנשים אמיתיים מדברים. סוף סוף מקום שמרגיש כן. 💙', likes: 3920, comments: 488, views: 31000, mins: 410 },
  { id: 'p7', type: 'video', author: 'Sara', avatar: av(45), meta: '🇪🇬 العربية · 6 min', topic: '🎬 וידאו', topicId: 'video', lang: 'ar', country: 'EG', gender: 'all', text: 'لحظة من القاهرة 🌇 רגע מקהיר', video: vid('ForBiggerFun'), likes: 6700, comments: 1240, views: 88000, mins: 18 },
  { id: 'p8', type: 'job', author: 'TechFlow', avatar: av(60), verified: true, meta: '🌐 Global · 15 min', topic: '💼 דרושים', topicId: 'jobs', lang: 'en', country: 'US', gender: 'all', text: 'מגייסים מפתח/ת Frontend — עבודה מרחוק מכל מקום 🌍', job: { title: 'Senior Frontend Developer', company: 'TechFlow', location: 'Remote 🌍', salary: '$7,000–$11,000 / חודש' }, likes: 1205, comments: 240, views: 19800, mins: 600 },
  { id: 'p9', type: 'image', author: 'Tom', avatar: av(51), meta: '🇮🇱 עברית · לפני 30 דק׳', topic: '🍕 אוכל', topicId: 'food', lang: 'he', country: 'IL', gender: 'all', text: 'הפיצה הכי טובה בתל אביב, בלי ויכוחים 🍕🔥', images: [img('pizza', 700, 600)], likes: 2030, comments: 410, views: 27000, mins: 60 },
  { id: 'p10', type: 'video', author: 'Carlos', avatar: av(15), meta: '🇧🇷 Português · 19 min', topic: '⚽ ספורט', topicId: 'sports', lang: 'pt', country: 'BR', gender: 'male', text: 'Golaço! ⚽ השער של הערב', video: vid('ForBiggerEscapes'), likes: 19400, comments: 4200, views: 410000, mins: 120 },
  { id: 'p11', type: 'poll', author: 'דנה', avatar: av(9), meta: '🇮🇱 עברית · לפני 1 שעה', topic: '🧠 בריאות', topicId: 'health', lang: 'he', country: 'IL', gender: 'all', poll: { q: 'כמה שעות שינה אתם ישנים בלילה?', options: [{ t: 'פחות מ-6', v: 42 }, { t: '6-7 שעות', v: 38 }, { t: '8+ שעות', v: 20 }] }, likes: 1880, comments: 320, views: 24000, mins: 200 },
  { id: 'p12', type: 'product', author: 'אוטו דיל', avatar: av(68), verified: true, meta: '🇮🇱 עברית · לפני 20 דק׳', topic: '🚗 רכב', topicId: 'cars', lang: 'he', country: 'IL', gender: 'all', text: 'מאזדה 3 2021, יד ראשונה, 45 אלף ק״מ, שמורה 🔑', images: [img('car1', 600, 600), img('car2', 600, 600), img('car3', 600, 600)], product: { title: 'Mazda 3 2021', price: '₪98,000', ship: 'איסוף עצמי' }, likes: 540, comments: 120, views: 9400, mins: 400 },
]

// ===== חדרי צאט (קטגוריות) =====
export const ROOMS = [
  ['tech', 'טכנולוגיה', '💻'], ['sports', 'ספורט', '⚽'], ['music', 'מוזיקה', '🎵'], ['food', 'אוכל', '🍕'],
  ['travel', 'טיולים', '✈️'], ['gaming', 'גיימינג', '🎮'], ['art', 'אמנות', '🎨'], ['news', 'חדשות', '📰'],
  ['cars', 'רכב', '🚗'], ['business', 'עסקים', '💼'], ['health', 'בריאות', '🧘'], ['fashion', 'אופנה', '👗'],
  ['science', 'מדע', '🔬'], ['movies', 'סרטים', '🎬'], ['pets', 'חיות', '🐶'], ['parenting', 'הורות', '👶'],
]

export const ROOM_MSGS: Record<string, { w: string; av: number; t: string; tl?: string }[]> = {
  tech: [
    { w: 'Raj 🇮🇳', av: 11, t: 'anyone tried the new AI chip?', tl: 'מישהו ניסה את שבב ה-AI החדש?' },
    { w: 'דנה 🇮🇱', av: 9, t: 'עברתי ל-Linux סופית 😎' },
    { w: 'Sofia 🇪🇸', av: 16, t: '¿alguien usa Rust aquí?', tl: 'מישהו משתמש כאן ב-Rust?' },
  ],
  default: [
    { w: 'Alex 🇺🇸', av: 12, t: 'love this room', tl: 'אוהב את החדר הזה' },
    { w: 'מאיה 🇮🇱', av: 44, t: 'סוף סוף מקום לנושא הזה 🙌' },
    { w: 'Yuki 🇯🇵', av: 26, t: 'こんにちは！', tl: 'שלום!' },
  ],
}
