import { style } from 'one'
import { memo } from 'react'

const row = style({ display: 'flex', flexDirection: 'column', gap: 3, paddingInline: 16 })
const bubble = style({
  maxWidth: 420,
  boxSizing: 'border-box',
  padding: '7px 12px',
  borderRadius: 17,
  fontSize: 13.5,
  lineHeight: '16px',
})
const mine = style({
  alignSelf: 'flex-end',
  backgroundImage: 'linear-gradient(var(--fresh), var(--dried))',
  color: 'var(--bone)',
})
const theirs = style({
  alignSelf: 'flex-start',
  backgroundColor: 'var(--clot)',
  color: 'var(--bone-90)',
})
const mineTail = style({ borderBottomRightRadius: 5 })
const theirsTail = style({ borderBottomLeftRadius: 5 })
const note = style({ fontSize: 10.5, lineHeight: '13px', color: 'var(--bone-40)' })

export const Bubble = memo(function Bubble({
  text,
  sender,
  isMine,
  starts,
  ends,
  last,
}: {
  text: string
  sender?: string
  isMine: boolean
  starts: boolean
  ends: boolean
  last: boolean
}) {
  return (
    <div
      className={row.className}
      style={{ paddingTop: starts ? 8 : 2, paddingBottom: last ? 10 : 0 }}
    >
      {sender && (
        <span className={note.className} style={{ paddingLeft: 12 }}>
          {sender}
        </span>
      )}
      <div
        {...style(
          bubble,
          isMine ? mine : theirs,
          ends && (isMine ? mineTail : theirsTail),
        )}
      >
        {text}
      </div>
      {isMine && last && (
        <span className={note.className} style={{ alignSelf: 'flex-end' }}>
          Sealed in blood
        </span>
      )}
    </div>
  )
})
