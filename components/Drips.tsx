import { style } from 'one'
import { memo } from 'react'

// where each drip hangs across the pane, how far it falls and how thick it is
const DRIPS = [
  [2, 22, 5],
  [7, 76, 8],
  [15, 18, 4],
  [20, 44, 6],
  [25.5, 124, 10],
  [31, 48, 6],
  [40, 14, 4],
  [44, 34, 5],
  [51, 92, 8],
  [56, 24, 4],
  [63.5, 12, 4],
  [69, 156, 11],
  [75, 60, 7],
  [82, 20, 4],
  [86.5, 40, 6],
  [92.5, 102, 8],
  [98, 28, 5],
] as const

const layer = style({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
})
const part = style({ position: 'absolute', top: 0, transformOrigin: 'top' })
const fall = style({ transition: 'transform 900ms cubic-bezier(0.22, 1.2, 0.36, 1)' })

export const Drips = memo(function Drips({ pulse }: { pulse: number }) {
  return (
    <div {...layer}>
      {DRIPS.map(([left, length, width], index) => {
        const reach = length + ((pulse * 5 + index * 3) % 7) * 5
        const drop = width * 1.5
        return (
          <div key={left} style={{ position: 'absolute', top: 0, left: `${left}%` }}>
            <div
              {...style(part, fall)}
              style={{
                left: width * -0.35,
                width: width * 0.7,
                height: 100,
                backgroundImage: 'linear-gradient(var(--fresh), var(--dried))',
                transform: `scaleY(${reach / 100})`,
              }}
            />
            <div
              {...part}
              style={{
                left: width * -1.3,
                width: width * 2.6,
                height: width * 1.3,
                borderRadius: `0 0 ${width * 1.3}px ${width * 1.3}px`,
                backgroundColor: 'var(--fresh)',
              }}
            />
            <div
              {...style(part, fall)}
              style={{
                left: drop / -2,
                width: drop,
                height: drop * 1.4,
                borderRadius: drop / 2,
                backgroundImage: 'linear-gradient(var(--dried), var(--fresh))',
                transform: `translateY(${reach - drop / 2}px)`,
              }}
            />
          </div>
        )
      })}
    </div>
  )
})
