import { style } from 'one'
import * as UI from 'one/ui'
import { memo } from 'react'
import { Avatar } from './Avatar'
import { Bubble } from './Bubble'
import { Composer } from './Composer'
import { Drips } from './Drips'
import type { Chat, Message } from '../chat/types'

const header = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  height: 'var(--bar-height)',
  flexShrink: 0,
  paddingInline: 16,
  userSelect: 'none',
  appRegion: 'drag',
})

const messageKey = (message: Message) => message.id
const messageType = (message: Message) => (message.from ? 'theirs' : 'mine')

const Messages = memo(function Messages({
  messages,
  group,
}: {
  messages: Message[]
  group?: boolean
}) {
  return (
    <UI.VirtualList
      items={messages}
      itemKey={messageKey}
      itemType={messageType}
      estimatedRowHeight={40}
      followEnd
      // a short chat starts at the top
      contentStyle={{ justifyContent: 'flex-start' }}
      style={{ position: 'absolute', inset: 0 }}
      renderItem={({ from, text }, index) => {
        const starts = index === 0 || messages[index - 1]!.from !== from
        const last = index === messages.length - 1
        return (
          <Bubble
            text={text}
            sender={group && starts ? from?.name : undefined}
            isMine={!from}
            starts={starts}
            ends={last || messages[index + 1]!.from !== from}
            last={last}
          />
        )
      }}
    />
  )
})

export function Conversation({
  chat,
  pulse,
  onSend,
}: {
  chat: Chat
  pulse: number
  onSend: (id: string, text: string) => void
}) {
  const count = chat.messages.length
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        backgroundColor: 'var(--pane)',
      }}
    >
      <header {...header}>
        <Avatar chat={chat} size={30} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span
            style={{
              fontFamily: 'Luminari',
              fontSize: 17,
              lineHeight: '21px',
              color: 'var(--bone)',
            }}
          >
            {chat.title}
          </span>
          <span style={{ fontSize: 11, lineHeight: '13px', color: 'var(--bone-40)' }}>
            {count === 1 ? '1 message' : `${count} messages`}
          </span>
        </div>
      </header>
      <div style={{ height: 3, flexShrink: 0, backgroundColor: 'var(--fresh)' }} />
      <div style={{ position: 'relative', flex: 1, minHeight: 0 }}>
        <Drips pulse={pulse} />
        <Messages key={chat.id} messages={chat.messages} group={chat.group} />
      </div>
      {chat.typing && (
        <div
          style={{
            height: 20,
            flexShrink: 0,
            paddingLeft: 28,
            fontSize: 11.5,
            color: 'var(--bone-50)',
          }}
        >
          {chat.person.name} is writing in blood…
        </div>
      )}
      <Composer chatId={chat.id} onSend={onSend} />
    </main>
  )
}
