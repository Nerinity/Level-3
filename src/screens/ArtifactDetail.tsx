import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ARTIFACTS } from '@/data/content'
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

  return (
    <div className="flex h-full w-full items-center justify-center bg-[rgba(8,9,11,0.94)] px-8 py-10 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex max-h-full w-full max-w-4xl flex-col gap-8 overflow-y-auto md:flex-row md:items-center"
      >
        {image && (
          <div className="mission-panel w-full shrink-0 overflow-hidden p-0 md:w-80">
            <img src={image} alt={artifact.title} className="h-56 w-full object-cover md:h-72" />
          </div>
        )}

        <div className="flex-1 text-left">
          <div className="layer-protocol mb-2">
            {artifact.code} ·{' '}
            <span className={status === 'activated' ? 'status-activated' : 'status-locked'}>
              {status === 'activated' ? 'STATUS: ACTIVATED' : 'STATUS: READING'}
            </span>
          </div>
          <div className="layer-title mb-4 text-2xl md:text-3xl">{artifact.title}</div>
          <div className="layer-protocol mb-6 normal-case tracking-normal text-[var(--slate-gray)]">
            MOC element — {artifact.mocElement}
          </div>

          <div className="layer-narrative mb-8 max-w-xl">
            {artifact.copy.map((line, i) => (
              <p key={i} className="mb-3 last:mb-0">
                {line}
              </p>
            ))}
          </div>

          <ProtocolButton variant="primary" onClick={closeArtifact}>
            Return to Map
          </ProtocolButton>
        </div>
      </motion.div>
    </div>
  )
}
