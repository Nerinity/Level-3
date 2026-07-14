import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

// TODO(content): the PRD names this screen "Final Hidden Layer / 第三层私人含义"
// but leaves the actual private text unwritten — it only notes the recipient
// should feel "amused, intimate" meeting a "third guest" in the dream. The
// paragraphs below are a restrained placeholder in the house tone. Replace with
// your own private line before this ships.
const LINES = [
  'Not every layer is meant to be found by everyone.',
  'There is a third guest inside this dream. Not a character on the map, not an artifact to unlock — just someone who built a snow fortress by hand, one brick at a time, so that it could belong to you.',
  'If you noticed her before this line, that was never an accident.',
  'Some things are hidden, not to stay secret forever, but to be found only by the person paying enough attention. You did.',
]

export function FinalHiddenLayer() {
  const goNext = useDreamStore((s) => s.goNext)

  return (
    <Scene variant="black" align="center">
      <div className="layer-protocol mb-8">Final Layer — Access Restricted To One Recipient</div>
      <div className="max-w-xl">
        {LINES.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 + i * 1.1 }}
            className="layer-narrative mb-5 last:mb-0"
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 + LINES.length * 1.1 + 0.8 }}
        className="mt-12"
      >
        <ProtocolButton variant="primary" onClick={goNext}>
          Continue
        </ProtocolButton>
      </motion.div>
    </Scene>
  )
}
