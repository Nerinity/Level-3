import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { FULL_DESIGN_READING_LINES as LINES } from '@/data/content'
import { useDreamStore } from '@/state/store'

export function FullDesignReading() {
  const goNext = useDreamStore((s) => s.goNext)

  return (
    <Scene variant="fortress" align="center" dim="heavy">
      <div className="max-w-2xl">
        {LINES.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 + i * 0.55, ease: 'easeOut' }}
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
        transition={{ duration: 1, delay: 0.4 + LINES.length * 0.55 + 0.8 }}
        className="mt-10"
      >
        <ProtocolButton variant="primary" onClick={goNext}>
          Continue
        </ProtocolButton>
      </motion.div>
    </Scene>
  )
}
