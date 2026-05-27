import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from './lib/store'
import { Header, Stories, BottomNav, Toast } from './components/Shell'
import Feed from './components/Feed'
import { Search, Live, Profile } from './components/Screens'

export default function App() {
  const { tab } = useStore()
  return (
    <div className="app-frame">
      <Header />
      <main className="flex-1 overflow-y-auto no-scrollbar bg-bg snap-y snap-proximity">
        <AnimatePresence mode="wait">
          <motion.div key={tab}
            initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}>
            {tab === 'feed' && <><Stories /><Feed /></>}
            {tab === 'search' && <Search />}
            {tab === 'live' && <Live />}
            {tab === 'profile' && <Profile />}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav />
      <Toast />
    </div>
  )
}
