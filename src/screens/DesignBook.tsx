import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

const ITEMS = [
  '01 · Written introduction',
  '02 · Full design reading',
  '03 · Design notes',
  '04 · Building instructions',
  '05 · The actual MOC',
]

export function DesignBook() {
  const goNext = useDreamStore((s) => s.goNext)

  return (
    <Scene variant="fortress" align="center" dim="heavy">
      <div className="mx-auto w-full max-w-xl text-center">
        <p className="layer-narrative mb-8">The digital dream has completed its delivery.</p>

        <p className="layer-protocol mb-4">You may now access</p>
        <div className="mission-panel mb-8">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.25 }}
              className="metadata-row"
            >
              <span className="value">{item}</span>
            </motion.div>
          ))}
        </div>

        <p className="layer-narrative mb-2">
          Pieces for this world traveled from 8 countries and regions before arriving here.
        </p>
        <p className="layer-narrative mb-10 status-gold">The physical object is on its way for collection.</p>

        <ProtocolButton variant="primary" onClick={goNext}>
          Begin Wake-Up Sequence
        </ProtocolButton>
      </div>
    </Scene>
  )
}
