import { AnimatePresence, motion } from 'framer-motion'
import { useDreamStore } from '@/state/store'
import { Boot } from '@/screens/Boot'
import { EntryGate } from '@/screens/EntryGate'
import { BirthdayMessage } from '@/screens/BirthdayMessage'
import { ClaimGift } from '@/screens/ClaimGift'
import { ArtifactMap } from '@/screens/ArtifactMap'
import { FullDesignReading } from '@/screens/FullDesignReading'
import { NumberDecryption } from '@/screens/NumberDecryption'
import { FinalHiddenLayer } from '@/screens/FinalHiddenLayer'
import { FileStatus } from '@/screens/FileStatus'
import { RequiredFeedback } from '@/screens/RequiredFeedback'
import { OwnershipTransfer } from '@/screens/OwnershipTransfer'
import { DesignBook } from '@/screens/DesignBook'
import { WakeUpSequence } from '@/screens/WakeUpSequence'
import { DreamClosed } from '@/screens/DreamClosed'

const SCREENS = {
  boot: Boot,
  'entry-gate': EntryGate,
  'birthday-message': BirthdayMessage,
  'claim-gift': ClaimGift,
  'artifact-map': ArtifactMap,
  'full-design-reading': FullDesignReading,
  'number-decryption': NumberDecryption,
  'final-hidden-layer': FinalHiddenLayer,
  'file-status': FileStatus,
  'required-feedback': RequiredFeedback,
  'ownership-transfer': OwnershipTransfer,
  'design-book': DesignBook,
  'wake-up': WakeUpSequence,
  'dream-closed': DreamClosed,
} as const

function App() {
  const screen = useDreamStore((s) => s.screen)
  const dreamClosed = useDreamStore((s) => s.dreamClosed)

  // Once the dream has been collapsed, the app always reopens on Dream Closed —
  // it never replays the story from the top (PRD section 19).
  const activeKey = dreamClosed ? 'dream-closed' : screen
  const Current = SCREENS[activeKey as keyof typeof SCREENS] ?? Boot

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      >
        <Current />
      </motion.div>
    </AnimatePresence>
  )
}

export default App
