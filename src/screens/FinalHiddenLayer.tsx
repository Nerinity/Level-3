import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { FINAL_HIDDEN_LAYER_LINES as LINES } from '@/data/content'
import { useDreamStore } from '@/state/store'

export function FinalHiddenLayer() {
  const goNext = useDreamStore((s) => s.goNext)

  return (
    <Scene variant="black" align="center">
      <div className="layer-protocol mb-8">Final Layer — Access Restricted To One Recipient</div>
      <div className="max-w-2xl">
        {LINES.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.4, ease: 'easeOut' }}
            className={
              i === 0
                ? 'layer-title mb-6 text-3xl md:text-4xl'
                : 'layer-narrative mb-3 text-base md:text-lg'
            }
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 + LINES.length * 0.4 + 0.6 }}
        className="mt-12"
      >
        <ProtocolButton variant="primary" onClick={goNext}>
          Continue
        </ProtocolButton>
      </motion.div>
    </Scene>
  )
}
