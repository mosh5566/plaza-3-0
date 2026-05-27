import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from './lib/store'
import { Header, StatsBar, BottomNav, Toast } from './components/Shell'
import Feed from './components/Feed'
import { Search, Rooms, Profile } from './components/Screens'
import { FilterSheet, ActiveChips } from './components/Filters'
import Create from './components/Create'

export default function App() {
  const { tab, room, creating } = useStore()
  const inChat = tab === 'rooms' && room
  return (
    <div className="app-frame">
      <Header />
      <main className={inChat ? 'flex-1 overflow-hidden flex flex-col bg-bg' : 'flex-1 overflow-y-auto no-scrollbar bg-bg snap-y snap-proximity'}>
        <AnimatePresence mode="wait">
          <motion.div key={tab + (room || '')}
            className={inChat ? 'flex-1 flex flex-col min-h-0' : ''}
            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.16 }}>
            {tab === 'feed' && <><StatsBar /><ActiveChips /><Feed /></>}
            {tab === 'search' && <Search />}
            {tab === 'rooms' && <Rooms />}
            {tab === 'profile' && <Profile />}
          </motion.div>
        </AnimatePresence>
      </main>
      {!inChat && <BottomNav />}
      <Toast />
      <FilterSheet />
      <AnimatePresence>{creating && <Create />}</AnimatePresence>
    </div>
  )
}
