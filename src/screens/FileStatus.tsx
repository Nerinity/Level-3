import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { ProtocolButton } from '@/components/ProtocolButton'
import { MetadataBlock } from '@/components/MetadataBlock'
import { useDreamStore } from '@/state/store'
import { openBrickLinkStudio, openStudioFile, isStudioFileAvailable } from '@/lib/openExternal'

export function FileStatus() {
  const goNext = useDreamStore((s) => s.goNext)
  const activatedArtifacts = useDreamStore((s) => s.activatedArtifacts)
  const fullReadingUnlocked = useDreamStore((s) => s.fullReadingUnlocked)
  const [openedFile, setOpenedFile] = useState(false)

  return (
    <Scene variant="fortress" align="center" dim="heavy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mission-panel w-full max-w-xl text-left"
      >
        <div className="layer-protocol mb-1">File &amp; Product Status</div>
        <div className="layer-title mb-6 text-xl md:text-2xl">Level III · The Snow Fortress</div>

        <MetadataBlock
          className="mb-8"
          rows={[
            ['Object', 'Level III · The Snow Fortress'],
            ['Artifacts activated', `${activatedArtifacts.length} / 7`],
            ['Full design reading', fullReadingUnlocked ? 'Unlocked' : 'Locked'],
            ['Number system', 'Decrypted'],
            ['Build status', 'Constructed and reserved under your name'],
          ]}
        />

        <div className="flex flex-col items-center gap-3">
          {isStudioFileAvailable() && (
            <ProtocolButton
              variant="primary"
              onClick={async () => {
                const opened = await openStudioFile()
                setOpenedFile(opened)
              }}
              className="w-full"
            >
              {openedFile ? 'Studio File Opened' : 'Open Studio File (.io)'}
            </ProtocolButton>
          )}

          <ProtocolButton variant="ghost" onClick={openBrickLinkStudio} className="w-full">
            View on BrickLink Studio (requires login)
          </ProtocolButton>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-10"
      >
        <ProtocolButton variant="primary" onClick={goNext}>
          Continue
        </ProtocolButton>
      </motion.div>
    </Scene>
  )
}
