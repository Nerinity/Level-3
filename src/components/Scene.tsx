import type { ReactNode } from 'react'
import backgroundImg from '@/assets/images/background.png'

interface SceneProps {
  children: ReactNode
  /** 'fortress' shows the snow-fortress panorama, 'black' is a pure dream-black stage. */
  variant?: 'fortress' | 'black'
  align?: 'center' | 'left'
  dim?: 'light' | 'heavy'
}

export function Scene({ children, variant = 'fortress', align = 'center', dim = 'light' }: SceneProps) {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[var(--dream-black)]">
      {variant === 'fortress' && (
        <>
          <img
            src={backgroundImg}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{
              filter: 'grayscale(0.55) contrast(1.08) brightness(0.55) saturate(0.7)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                dim === 'heavy'
                  ? 'radial-gradient(ellipse at 50% 40%, rgba(8,9,11,0.35) 0%, rgba(8,9,11,0.92) 75%)'
                  : 'radial-gradient(ellipse at 50% 40%, rgba(8,9,11,0.15) 0%, rgba(8,9,11,0.82) 78%)',
            }}
          />
        </>
      )}
      <div
        className={
          'relative z-10 flex h-full w-full flex-col px-10 py-14 md:px-20 md:py-16' +
          (align === 'center' ? ' items-center justify-center text-center' : ' items-start justify-center text-left')
        }
      >
        {children}
      </div>
    </div>
  )
}
