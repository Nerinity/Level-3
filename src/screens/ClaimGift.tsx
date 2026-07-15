import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { MetadataBlock } from '@/components/MetadataBlock'
import { useDreamStore } from '@/state/store'

export function ClaimGift() {
  const goNext = useDreamStore((s) => s.goNext)
  const claimGift = useDreamStore((s) => s.claimGift)
  const [claimed, setClaimed] = useState(false)

  return (
    <Scene variant="fortress" align="center">
      {!claimed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <div className="layer-protocol mb-8">A birthday object has been detected.</div>

          <div className="layer-title mb-1 text-3xl md:text-4xl">Level III</div>
          <div className="layer-narrative mb-8 italic">The Snow Fortress</div>

          <MetadataBlock
            className="mb-10"
            rows={[
              ['Type', 'Physical Dream-World'],
              ['Medium', 'LEGO · Inception · Nolan · Private Commission'],
              ['Status', 'Constructed and reserved under your name'],
            ]}
          />

          <ProtocolButton
            variant="primary"
            onClick={() => {
              claimGift()
              setClaimed(true)
            }}
          >
            Claim Level III
          </ProtocolButton>
        </motion.div>
      )}

      {claimed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <div className="layer-title mb-2 text-2xl md:text-3xl status-activated">Gift claimed.</div>
          <div className="layer-narrative mb-10">Level III is now open.</div>

          <p className="layer-narrative mb-10 w-max max-w-none whitespace-nowrap text-center">
            <span className="status-gold text-3xl font-medium">7</span> artifacts must be activated before the full
            design reading can be unlocked.
          </p>

          <ProtocolButton variant="primary" onClick={goNext}>
            Enter Artifact Map
          </ProtocolButton>
        </motion.div>
      )}
    </Scene>
  )
}
