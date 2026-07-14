import { useEffect, useState } from 'react'

interface TypeLineProps {
  text: string
  startDelay?: number
  speed?: number
  className?: string
  onDone?: () => void
  cursor?: boolean
}

/** Reveals `text` one character at a time, like a terminal typing out a protocol line. */
export function TypeLine({ text, startDelay = 0, speed = 22, className = '', onDone, cursor = false }: TypeLineProps) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let charTimer: ReturnType<typeof setInterval>
    const startTimer = setTimeout(() => {
      let i = 0
      charTimer = setInterval(() => {
        i += 1
        setShown(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(charTimer)
          setDone(true)
          onDone?.()
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(startTimer)
      clearInterval(charTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, startDelay, speed])

  return (
    <div className={className}>
      {shown}
      {cursor && !done && <span className="cursor-blink" />}
    </div>
  )
}
