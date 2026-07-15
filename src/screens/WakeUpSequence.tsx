import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

export function WakeUpSequence() {
  const goNext = useDreamStore((s) => s.goNext)
  const [collapsing, setCollapsing] = useState(false)
  const [count, setCount] = useState(10)

  useEffect(() => {
    if (!collapsing) return
    if (count <= 0) {
      const t = setTimeout(goNext, 900)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsing, count])

  return (
    <Scene variant="black" align="center">
      {!collapsing ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="max-w-lg">
          <p className="layer-narrative mb-4">The dream has reached its final layer.</p>
          <p className="layer-narrative mb-2">The digital file will now close.</p>
          <p className="layer-narrative mb-2">The paper instructions will remain.</p>
          <p className="layer-narrative mb-8">Reality is waiting for you to explore.</p>

          <p className="layer-protocol mb-1">This program will only remove its own dream files.</p>
          <p className="layer-protocol mb-10">No personal files will be touched.</p>

          <ProtocolButton variant="primary" onClick={() => setCollapsing(true)}>
            Collapse the Dream
          </ProtocolButton>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={count}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.3 }}
            transition={{ duration: 0.3 }}
            className="layer-title text-8xl md:text-9xl"
            style={{ color: 'var(--inception-blue-bright)', textShadow: '0 0 32px rgba(90, 171, 242, 0.65)' }}
          >
            {count}
          </motion.div>
        </AnimatePresence>
      )}
    </Scene>
  )
}
