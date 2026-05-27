import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

export default function Sheet({ open, onClose, title, children, footer }: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="absolute inset-0 z-40 bg-black/40" />
          <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute inset-x-0 bottom-0 z-50 bg-surface rounded-t-3xl max-h-[88%] flex flex-col shadow-float">
            <div className="w-10 h-1 rounded-full bg-line mx-auto mt-2.5 mb-1" />
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <h3 className="font-extrabold text-ink text-[17px]">{title}</h3>
              <button onClick={onClose} className="text-mut text-xl w-8 h-8 grid place-items-center">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4">{children}</div>
            {footer && <div className="flex gap-2.5 px-5 py-3 border-t border-line pb-[max(0.75rem,env(safe-area-inset-bottom))]">{footer}</div>}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
