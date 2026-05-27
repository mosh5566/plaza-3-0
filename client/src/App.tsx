import { motion } from 'framer-motion'

// מסך פתיחה זמני לאימות ה-scaffold. ה-shell האמיתי נבנה ב-Phase 3.
export default function App() {
  return (
    <div className="app-frame">
      <div className="flex-1 flex flex-col items-center justify-center text-center px-8 bg-bg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="text-6xl mb-4"
        >
          🌍
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight text-ink"
        >
          PLAZA <span className="text-acc">3.0</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-3 text-sub text-sm leading-relaxed max-w-xs"
        >
          הכיכר הגלובלית — אין אלגוריתם, כולם שווים, הכל נעלם תוך 24 שעות.
          <br />
          <span className="text-mut">הסקפולד עובד ✓ — בונים את החוויה...</span>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-acc px-6 py-3 text-white font-bold shadow-glow"
        >
          ✨ נבנה ברמת מיליון דולר
        </motion.div>
      </div>
    </div>
  )
}
