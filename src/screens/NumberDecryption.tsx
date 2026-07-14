import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { NUMBER_FACTS } from '@/data/content'
import { useDreamStore } from '@/state/store'

export function NumberDecryption() {
  const goNext = useDreamStore((s) => s.goNext)

  return (
    <Scene variant="fortress" align="left" dim="heavy">
      <div className="mx-auto w-full max-w-2xl">
        <div className="layer-protocol mb-2">Number System — Decryption</div>
        <div className="layer-title mb-10 text-2xl md:text-3xl">LVL II I</div>

        <div className="mission-panel">
          {NUMBER_FACTS.map((fact, i) => (
            <motion.div
              key={fact.number}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.35 }}
              className="mb-6 last:mb-0"
            >
              <div className="flex items-baseline gap-4">
                <span className="layer-title status-gold text-2xl">{fact.number}</span>
                <span className="layer-protocol">{fact.label}</span>
              </div>
              <p className="layer-narrative mt-1 max-w-lg">{fact.copy}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.25 + NUMBER_FACTS.length * 0.35 + 0.6 }}
          className="mt-10"
        >
          <ProtocolButton variant="primary" onClick={goNext}>
            Continue
          </ProtocolButton>
        </motion.div>
      </div>
    </Scene>
  )
}
