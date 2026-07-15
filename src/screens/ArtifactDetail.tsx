import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ARTIFACTS, NUMBER_FACTS } from '@/data/content'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'

const IMAGES: Record<string, string> = {
  totem: new URL('@/assets/images/totem.png', import.meta.url).href,
  'snow-fortress': new URL('@/assets/images/snow-fortress.png', import.meta.url).href,
  'infinity-slope': new URL('@/assets/images/infinity-slope.png', import.meta.url).href,
  'snow-mountain': new URL('@/assets/images/snow-mountain.png', import.meta.url).href,
  'hidden-gate': new URL('@/assets/images/hidden-gate.png', import.meta.url).href,
  'seven-pines': new URL('@/assets/images/seven-pines.png', import.meta.url).href,
}

export function ArtifactDetail({ id }: { id: string }) {
  const artifact = ARTIFACTS.find((a) => a.id === id)!
  const closeArtifact = useDreamStore((s) => s.closeArtifact)
  const activateArtifact = useDreamStore((s) => s.activateArtifact)
  const activatedArtifacts = useDreamStore((s) => s.activatedArtifacts)
  const [status, setStatus] = useState<'reading' | 'activated'>(
    activatedArtifacts.includes(id) ? 'activated' : 'reading',
  )

  useEffect(() => {
    if (status === 'activated') return
    const t = setTimeout(() => {
      activateArtifact(id)
      setStatus('activated')
    }, 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const image = IMAGES[id]
  const isNumberDecryption = id === 'number-code'

  return (
    <div className="flex h-full w-full items-start justify-center overflow-y-auto bg-[rgba(8,9,11,0.94)] px-8 py-14 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex w-full max-w-2xl flex-col items-center text-center"
      >
        {image && (
          <div className="mission-panel mb-8 w-full max-w-sm shrink-0 overflow-hidden p-0">
            <img src={image} alt={artifact.title} className="h-56 w-full object-cover" />
          </div>
        )}

        <div className="layer-protocol mb-2">
          {artifact.code} ·{' '}
          <span className={status === 'activated' ? 'status-activated' : 'status-locked'}>
            {status === 'activated' ? 'STATUS: ACTIVATED' : 'STATUS: READING'}
          </span>
        </div>
        <div className="layer-title mb-4 text-2xl md:text-3xl">{artifact.title}</div>
        <div className="layer-protocol mb-8 normal-case tracking-normal text-[var(--slate-gray)]">
          MOC element — {artifact.mocElement}
        </div>

        {isNumberDecryption ? (
          <div className="mission-panel mb-8 w-full max-w-lg">
            {NUMBER_FACTS.map((fact, i) => (
              <motion.div
                key={fact.number}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.45, ease: 'easeOut' }}
                className="mb-5 text-center last:mb-0"
              >
                <div className="mb-1 flex items-baseline justify-center gap-3">
                  <span className="layer-title status-gold text-xl">{fact.number}</span>
                  <span className="layer-protocol">{fact.label}</span>
                </div>
                {fact.copy.map((line, j) => (
                  <p key={j} className="layer-narrative">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="layer-narrative mb-8 max-w-lg">
            {artifact.copy.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.28, ease: 'easeOut' }}
                className="mb-3 last:mb-0"
              >
                {line}
              </motion.p>
            ))}
          </div>
        )}

        <ProtocolButton variant="primary" onClick={closeArtifact}>
          Return to Map
        </ProtocolButton>
      </motion.div>
    </div>
  )
}
