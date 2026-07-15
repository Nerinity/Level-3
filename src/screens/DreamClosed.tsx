import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Scene } from '@/components/Scene'
import { useDreamStore } from '@/state/store'
import { writeDreamClosedNote } from '@/lib/dreamFiles'
import { scheduleSelfDestruct } from '@/lib/selfDestruct'

export function DreamClosed() {
  const closeDream = useDreamStore((s) => s.closeDream)
  const dreamClosed = useDreamStore((s) => s.dreamClosed)
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current || dreamClosed) return
    ran.current = true
    closeDream()
    writeDreamClosedNote()
    scheduleSelfDestruct()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Scene variant="black" align="center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
        <div className="layer-title mb-8 text-2xl md:text-3xl">Dream closed.</div>
        <p className="layer-narrative mb-2">The gift remains. The person stays.</p>
        <p className="layer-narrative status-gold mt-10">With love, your Nerin W.</p>
      </motion.div>
    </Scene>
  )
}
