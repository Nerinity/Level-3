import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { MetadataBlock } from '@/components/MetadataBlock'
import { useDreamStore } from '@/state/store'

const RIGHTS: [string, string][] = [
  ['Ownership rights', 'Transferred'],
  ['Display rights', 'Transferred'],
  ['Naming rights', 'Shared'],
  ['Emotional interpretation rights', 'Shared'],
  ['Birthday gift rights', 'Permanently assigned'],
]

export function OwnershipTransfer() {
  const goNext = useDreamStore((s) => s.goNext)
  const signOwnership = useDreamStore((s) => s.signOwnership)
  const [name, setName] = useState('')
  const [signed, setSigned] = useState(false)

  const handleSign = () => {
    if (!name.trim()) return
    signOwnership(name.trim())
    setSigned(true)
  }

  return (
    <Scene variant="fortress" align="center" dim="heavy">
      <div className="mission-panel w-full max-w-xl text-left">
        <div className="layer-protocol mb-1">Ownership Transfer Form</div>
        <div className="layer-title mb-6 text-xl md:text-2xl">Level III · The Snow Fortress</div>

        <MetadataBlock
          className="mb-6"
          rows={[
            ['Object', 'Level III · The Snow Fortress'],
            ['Recipient', 'Mr. Guanting Wu'],
            ['Builder', 'Nerin W.'],
            ['Date', '2026 · VII · XXI'],
          ]}
        />

        <div className="metadata-row mb-2" style={{ border: 'none', padding: 0 }} />
        {RIGHTS.map(([label, value]) => (
          <div className="metadata-row" key={label}>
            <span>{label}</span>
            <span className="value status-activated">{value}</span>
          </div>
        ))}

        {!signed ? (
          <div className="mt-8">
            <div className="layer-protocol mb-3">Type your name to accept Level III</div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="mb-6 w-full border border-[var(--border-hairline-strong)] bg-transparent px-4 py-3 font-[var(--font-system)] text-sm tracking-wide text-[var(--snow-white)] outline-none focus:border-[var(--frost-cyan)]"
            />
            <ProtocolButton variant="primary" disabled={!name.trim()} onClick={handleSign}>
              Sign &amp; Accept
            </ProtocolButton>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-8"
          >
            <div className="layer-title mb-2 text-lg status-activated">Signature received.</div>
            <div className="layer-narrative mb-8">Level III now belongs to you.</div>
            <ProtocolButton variant="primary" onClick={goNext}>
              Continue
            </ProtocolButton>
          </motion.div>
        )}
      </div>
    </Scene>
  )
}
