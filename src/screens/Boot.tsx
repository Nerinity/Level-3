import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { TypeLine } from '@/components/TypeLine'
import { ProtocolButton } from '@/components/ProtocolButton'
import { MetadataBlock } from '@/components/MetadataBlock'
import { useDreamStore } from '@/state/store'

export function Boot() {
  const goNext = useDreamStore((s) => s.goNext)
  const [stage, setStage] = useState(0)

  return (
    <Scene variant="black" align="center">
      <div className="layer-protocol mb-3">{'2026 · VII · XXI'}</div>
      <div className="layer-protocol mb-14 text-base tracking-[0.3em]">00:00</div>

      <TypeLine
        text="DREAM ACCESS REQUEST DETECTED."
        className="layer-title mb-10 text-2xl md:text-3xl"
        cursor
        startDelay={400}
        speed={35}
        onDone={() => setTimeout(() => setStage(1), 500)}
      />

      {stage >= 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1 }}>
          <MetadataBlock
            className="mb-12"
            rows={[
              ['Recipient', 'Mr. Guanting Wu'],
              ['Status', 'Birthday Verified'],
              ['Dream Layer', 'III'],
              ['Protocol', 'Gift Delivery'],
              ['Object Status', 'Constructed'],
            ]}
          />
        </motion.div>
      )}

      {stage >= 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <ProtocolButton variant="primary" onClick={goNext}>
            Enter Dream Level III
          </ProtocolButton>
        </motion.div>
      )}
    </Scene>
  )
}
