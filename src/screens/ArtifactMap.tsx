import { AnimatePresence, motion } from 'framer-motion'
import backgroundImg from '@/assets/images/background.png'
import { ARTIFACTS } from '@/data/content'
import { ProtocolButton } from '@/components/ProtocolButton'
import { useDreamStore } from '@/state/store'
import { ArtifactDetail } from './ArtifactDetail'

// Ordered ascending path, bottom-left to top-right — a climb toward the
// fortress that also happens to enforce the A01 → A07 click order visually.
const HOTSPOTS: { x: number; y: number }[] = [
  { x: 12, y: 82 },
  { x: 24, y: 70 },
  { x: 36, y: 58 },
  { x: 48, y: 46 },
  { x: 60, y: 38 },
  { x: 72, y: 30 },
  { x: 84, y: 22 },
]

export function ArtifactMap() {
  const goNext = useDreamStore((s) => s.goNext)
  const activeArtifact = useDreamStore((s) => s.activeArtifact)
  const openArtifact = useDreamStore((s) => s.openArtifact)
  const activatedArtifacts = useDreamStore((s) => s.activatedArtifacts)
  const fullReadingUnlocked = useDreamStore((s) => s.fullReadingUnlocked)
  const nextIndex = activatedArtifacts.length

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
        <div>
          <div className="layer-title text-xl md:text-2xl">Artifact Map</div>
          <div className="layer-protocol mt-1">
            Activated {activatedArtifacts.length} / {ARTIFACTS.length}
          </div>
        </div>

        <div className="relative flex-1">
          {ARTIFACTS.map((artifact, i) => {
            const pos = HOTSPOTS[i]
            const isActivated = activatedArtifacts.includes(artifact.id)
            const isNext = i === nextIndex
            const isClickable = isActivated || isNext
            const isFuture = i > nextIndex

            return (
              <button
                key={artifact.id}
                onClick={() => isClickable && openArtifact(artifact.id)}
                disabled={!isClickable}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  cursor: isClickable ? 'pointer' : 'not-allowed',
                }}
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 font-[var(--font-system)] text-sm font-semibold tracking-wide transition-all duration-300"
                  style={{
                    borderColor: isActivated
                      ? 'var(--inception-blue-bright)'
                      : isNext
                        ? 'var(--inception-blue)'
                        : 'var(--border-hairline)',
                    background: isActivated ? 'var(--inception-blue)' : 'transparent',
                    color: isActivated ? '#08090b' : isFuture ? 'var(--fog-gray)' : 'var(--mist-gray)',
                    opacity: isFuture ? 0.45 : 1,
                    boxShadow: isActivated
                      ? '0 0 22px 2px rgba(90, 171, 242, 0.65)'
                      : isNext
                        ? '0 0 16px 1px rgba(47, 134, 214, 0.55)'
                        : 'none',
                    animation: isNext ? 'pulse-ring 1.8s ease-in-out infinite' : undefined,
                  }}
                >
                  {artifact.code}
                </span>
                <span
                  className={
                    'layer-protocol absolute left-1/2 top-16 w-max -translate-x-1/2 whitespace-nowrap text-[0.65rem] opacity-0 transition-opacity duration-200 group-hover:opacity-100' +
                    (isActivated ? ' status-activated' : '')
                  }
                >
                  {artifact.title}
                </span>
              </button>
            )
          })}
        </div>

        {fullReadingUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="mission-panel pointer-events-auto flex flex-col items-center gap-5 px-12 py-10 text-center">
              <div className="layer-protocol status-activated">All 7 Artifacts Activated</div>
              <div className="layer-title text-xl md:text-2xl">Layer Unlocked</div>
              <ProtocolButton variant="primary" onClick={goNext}>
                Unlock Full Design Reading
              </ProtocolButton>
            </div>
          </motion.div>
        )}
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
