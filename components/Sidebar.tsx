import { style } from 'one'
import * as UI from 'one/ui'
import { memo, useState } from 'react'
import { Avatar } from './Avatar'
import type { Chat } from '../chat/types'

const sidebar = style({
  display: 'flex',
  flexDirection: 'column',
  width: 300,
  flexShrink: 0,
  backgroundColor: 'var(--side)',
  borderRight: '1px solid var(--dried)',
})

const title = style({
  display: 'flex',
  alignItems: 'center',
  height: 'var(--bar-height)',
  flexShrink: 0,
  // clears the window buttons
  paddingLeft: 92,
  fontFamily: 'Luminari',
  fontSize: 19,
  color: 'var(--fresh)',
  userSelect: 'none',
  appRegion: 'drag',
})

const search = style({
  height: 28,
  flexShrink: 0,
  marginInline: 12,
  marginBottom: 10,
  paddingInline: 10,
  border: 'none',
  outline: 'none',
  borderRadius: 8,
  backgroundColor: 'var(--clot)',
  color: 'var(--bone)',
  fontSize: 13,
})

const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  paddingInline: 8,
})

const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flexShrink: 0,
  padding: '9px 10px 9px 6px',
  border: 'none',
  borderRadius: 9,
  textAlign: 'left',
  fontFamily: 'inherit',
  color: 'var(--bone-50)',
  backgroundColor: { default: 'transparent', hover: 'var(--hover)' },
})

const picked = style({
  color: 'var(--bone-80)',
  backgroundColor: { default: 'var(--fresh)', hover: 'var(--fresh)' },
})

const oneLine = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})

const Row = memo(function Row({
  chat,
  open,
  onOpen,
}: {
  chat: Chat
  open: boolean
  onOpen: (id: string) => void
}) {
  return (
    <button
      type="button"
      aria-current={open}
      onClick={() => onOpen(chat.id)}
      {...style(row, open && picked)}
    >
      <span
        style={{
          width: 8,
          height: 8,
          flexShrink: 0,
          borderRadius: 4,
          backgroundColor: chat.unread ? 'var(--fresh)' : 'transparent',
        }}
      />
      <Avatar chat={chat} size={40} />
      <span
        style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            className={oneLine.className}
            style={{
              flex: 1,
              fontSize: 13,
              lineHeight: '17px',
              fontWeight: 600,
              color: 'var(--bone)',
            }}
          >
            {chat.title}
          </span>
          <span style={{ fontSize: 11.5 }}>{chat.when}</span>
        </span>
        <span className={oneLine.className} style={{ fontSize: 12, lineHeight: '16px' }}>
          {chat.typing ? 'typing…' : chat.messages.at(-1)?.text}
        </span>
      </span>
    </button>
  )
})

export function Sidebar({
  chats,
  open,
  onOpen,
}: {
  chats: Chat[]
  open: string
  onOpen: (id: string) => void
}) {
  const [query, setQuery] = useState('')
  const needle = query.toLowerCase()
  return (
    <aside {...sidebar}>
      <header {...title}>One Messages</header>
      <UI.Input value={query} onValueChange={setQuery} placeholder="Search" {...search} />
      <nav {...list}>
        {chats.map(
          (chat) =>
            chat.title.toLowerCase().includes(needle) && (
              <Row key={chat.id} chat={chat} open={chat.id === open} onOpen={onOpen} />
            ),
        )}
      </nav>
      <footer style={{ padding: '10px 16px', fontSize: 11, color: 'var(--bone-50)' }}>
        Demo chats
      </footer>
    </aside>
  )
}
