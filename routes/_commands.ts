import { defineCommands } from 'one'

export default defineCommands({
  'chat.1': { label: 'Chat 1', shortcut: 'Mod+1' },
  'chat.2': { label: 'Chat 2', shortcut: 'Mod+2' },
  'chat.3': { label: 'Chat 3', shortcut: 'Mod+3' },
  'chat.4': { label: 'Chat 4', shortcut: 'Mod+4' },
  'chat.5': { label: 'Chat 5', shortcut: 'Mod+5' },
  'chat.6': { label: 'Chat 6', shortcut: 'Mod+6' },
  'chat.7': { label: 'Chat 7', shortcut: 'Mod+7' },
})

export const menu = [
  {
    label: 'Chats',
    items: ['chat.1', 'chat.2', 'chat.3', 'chat.4', 'chat.5', 'chat.6', 'chat.7'],
  },
]
