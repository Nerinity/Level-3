import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

const BELONGINGS: { text: string; emphasis: boolean }[] = [
  { text: 'Snow.', emphasis: true },
  { text: 'Structure.', emphasis: true },
  { text: 'Difficulty.', emphasis: true },
  { text: 'Precision.', emphasis: true },
  { text: 'Impossible architecture.', emphasis: false },
]

export function BirthdayMessage() {
  const goNext = useDreamStore((s) => s.goNext)
  const markBirthdayRead = useDreamStore((s) => s.markBirthdayRead)

  const handleContinue = () => {
    markBirthdayRead()
    goNext()
  }

  return (
    <Scene variant="fortress" align="center" dim="heavy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="mission-panel max-w-xl text-center"
      >
        <div className="layer-title mb-1 text-2xl md:text-3xl">Mr. Guanting Wu.</div>
        <div className="layer-title mb-8 text-2xl md:text-3xl status-gold">Happy birthday.</div>

        <p className="layer-narrative mb-6">
          At 00:00 on July 21, 2026, a dream was opened under your name.
        </p>

        <p className="layer-narrative mb-4">This world was built from things that already belonged to you:</p>
        <div className="mb-6">
          {BELONGINGS.map(({ text, emphasis }) => (
            <p
              key={text}
              className={
                emphasis
                  ? 'layer-narrative font-semibold italic text-[var(--snow-white)]'
                  : 'layer-narrative text-[var(--snow-white)]'
              }
            >
              {text}
            </p>
          ))}
        </div>
        <p className="layer-narrative">
          And the kind of inner commitment that does not leave just because the road becomes long.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="mt-10"
      >
        <ProtocolButton variant="primary" onClick={handleContinue}>
          Continue
        </ProtocolButton>
      </motion.div>
    </Scene>
  )
}
