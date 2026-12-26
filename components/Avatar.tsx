import { style } from 'one'
import type { Chat } from '../chat/types'

const circle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  borderRadius: '50%',
  color: 'var(--bone)',
  fontWeight: 600,
})

export function Avatar({ chat, size }: { chat: Chat; size: number }) {
  return (
    <div
      className={circle.className}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        backgroundColor: chat.person.color,
      }}
    >
      {chat.group ? (
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <circle cx="8" cy="8.5" r="3.5" />
          <circle cx="16.5" cy="8" r="3.5" />
          <path d="M1 19c0-3.6 3-6 7-6s7 2.4 7 6z" />
          <path d="M16.5 19H23c0-3.8-2.6-6.2-6.5-6.2-.9 0-1.7.1-2.4.4 1.5 1.3 2.4 3.3 2.4 5.8z" />
        </svg>
      ) : (
        chat.person.initials
      )}
    </div>
  )
}
