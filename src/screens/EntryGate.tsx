import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

export function EntryGate() {
  const goNext = useDreamStore((s) => s.goNext)
  const confirmIdentity = useDreamStore((s) => s.confirmIdentity)
  const [isGuanting, setIsGuanting] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const bothConfirmed = isGuanting && isReady

  useEffect(() => {
    if (!bothConfirmed) return
    confirmIdentity()
    const t = setTimeout(goNext, 2400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bothConfirmed])

  return (
    <Scene variant="fortress" align="center">
      <div className="layer-protocol mb-6">Identity Confirmation Required</div>

      {!bothConfirmed && (
        <div className="flex flex-col gap-5">
          <ProtocolButton variant={isGuanting ? 'primary' : 'default'} onClick={() => setIsGuanting(true)}>
            {isGuanting ? '✓ I Am Guanting Wu' : 'I Am Guanting Wu'}
          </ProtocolButton>
          <ProtocolButton variant={isReady ? 'primary' : 'default'} onClick={() => setIsReady(true)}>
            {isReady ? '✓ I Am Ready to Enter' : 'I Am Ready to Enter'}
          </ProtocolButton>
        </div>
      )}

      {bothConfirmed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="layer-title text-xl md:text-2xl"
        >
          <div className="mb-3">Access granted.</div>
          <div className="layer-protocol text-sm normal-case tracking-normal text-[var(--frost-cyan)]">
            Dream architecture initializing...
          </div>
        </motion.div>
      )}
    </Scene>
  )
}
