import '../components/theme.css'
import { useCommand } from 'one'
import { useChats } from '../chat/useChats'
import { Conversation } from '../components/Conversation'
import { Sidebar } from '../components/Sidebar'

const CHAT_COMMANDS = [
  'chat.1',
  'chat.2',
  'chat.3',
  'chat.4',
  'chat.5',
  'chat.6',
  'chat.7',
] as const

function ChatShortcut({
  command,
  onOpen,
}: {
  command: (typeof CHAT_COMMANDS)[number]
  onOpen: () => void
}) {
  useCommand(command, onOpen)
  return null
}

export default function Messages() {
  const { chats, open, pulse, openChat, send } = useChats()
  const chat = chats.find((entry) => entry.id === open)!
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        colorScheme: 'dark',
        fontFamily: 'system-ui',
        color: 'var(--bone)',
        backgroundColor: 'var(--pane)',
      }}
    >
      {CHAT_COMMANDS.map((command, index) => (
        <ChatShortcut
          key={command}
          command={command}
          onOpen={() => openChat(chats[index]!.id)}
        />
      ))}
      <Sidebar chats={chats} open={open} onOpen={openChat} />
      <Conversation chat={chat} pulse={pulse} onSend={send} />
    </div>
  )
}
