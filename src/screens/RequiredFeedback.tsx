import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

export function RequiredFeedback() {
  const goNext = useDreamStore((s) => s.goNext)
  const acceptFeedback = useDreamStore((s) => s.acceptFeedback)
  const [rejected, setRejected] = useState(false)
  const [glitching, setGlitching] = useState(false)

  const handleNo = () => {
    setRejected(true)
    setGlitching(true)
    setTimeout(() => setGlitching(false), 280)
  }

  const handleYes = () => {
    acceptFeedback()
    goNext()
  }

  return (
    <Scene variant="black" align="center">
      <div className="layer-title mb-10 text-2xl md:text-3xl">Do you like Level III?</div>

      {rejected && (
        <div className={'layer-protocol mb-8 text-[var(--inception-red-bright)]' + (glitching ? ' glitch' : '')}>
          Invalid response. You must like Level III.
        </div>
      )}

      <div className="flex gap-5">
        <ProtocolButton variant="primary" onClick={handleYes}>
          Yes, I Like It
        </ProtocolButton>
        {!rejected && (
          <motion.div exit={{ opacity: 0 }}>
            <ProtocolButton variant="ghost" onClick={handleNo}>
              No
            </ProtocolButton>
          </motion.div>
        )}
      </div>
    </Scene>
  )
}
