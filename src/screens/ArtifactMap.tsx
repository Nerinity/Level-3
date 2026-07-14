import { AnimatePresence, motion } from 'framer-motion'
import backgroundImg from '@/assets/images/background.png'
import { ARTIFACTS } from '@/data/content'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'
import { ArtifactDetail } from './ArtifactDetail'

// Stylized hotspot positions (percent of the panorama) — approximate placements
// across the fortress/mountain scene, not a literal 1:1 map of the physical MOC.
const HOTSPOTS: Record<string, { x: number; y: number }> = {
  'snow-fortress': { x: 74, y: 30 },
  totem: { x: 66, y: 40 },
  'hidden-gate': { x: 59, y: 54 },
  'snow-mountain': { x: 22, y: 52 },
  'infinity-slope': { x: 46, y: 70 },
  'seven-pines': { x: 36, y: 74 },
  'number-code': { x: 51, y: 87 },
}

export function ArtifactMap() {
  const goNext = useDreamStore((s) => s.goNext)
  const activeArtifact = useDreamStore((s) => s.activeArtifact)
  const openArtifact = useDreamStore((s) => s.openArtifact)
  const activatedArtifacts = useDreamStore((s) => s.activatedArtifacts)
  const fullReadingUnlocked = useDreamStore((s) => s.fullReadingUnlocked)

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[var(--dream-black)]">
      <img
        src={backgroundImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'grayscale(0.5) contrast(1.05) brightness(0.6) saturate(0.75)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(8,9,11,0.1) 0%, rgba(8,9,11,0.85) 82%)' }}
      />

      <div className="relative z-10 flex h-full w-full flex-col px-8 py-8 md:px-14 md:py-10">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <div className="layer-title text-xl md:text-2xl">Artifact Map</div>
            <div className="layer-protocol mt-1">
              Activated {activatedArtifacts.length} / {ARTIFACTS.length}
            </div>
          </div>
          <ProtocolButton
            variant={fullReadingUnlocked ? 'primary' : 'default'}
            disabled={!fullReadingUnlocked}
            onClick={goNext}
          >
            Unlock Full Design Reading
          </ProtocolButton>
        </div>

        <div className="relative flex-1">
          {ARTIFACTS.map((artifact) => {
            const pos = HOTSPOTS[artifact.id]
            const isActivated = activatedArtifacts.includes(artifact.id)
            return (
              <button
                key={artifact.id}
                onClick={() => openArtifact(artifact.id)}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <span
                  className="block h-2.5 w-2.5 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: isActivated ? 'var(--frost-cyan)' : 'var(--border-hairline-strong)',
                    background: isActivated ? 'var(--frost-cyan)' : 'transparent',
                    boxShadow: isActivated ? '0 0 14px 2px rgba(127,184,196,0.65)' : 'none',
                  }}
                />
                <span
                  className={
                    'layer-protocol absolute left-1/2 top-4 w-max -translate-x-1/2 whitespace-nowrap text-[0.65rem] opacity-0 transition-opacity duration-200 group-hover:opacity-100' +
                    (isActivated ? ' status-activated' : '')
                  }
                >
                  {artifact.code} · {artifact.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeArtifact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-20"
          >
            <ArtifactDetail id={activeArtifact} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
