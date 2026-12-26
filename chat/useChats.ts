import { useCallback, useReducer } from 'react'
import { demoChats } from './demo'
import type { Chat, Message } from './types'

type State = { chats: Chat[]; open: string; pulse: number }
type Action =
  | { type: 'open' | 'typing' | 'reply'; id: string }
  | { type: 'send'; id: string; text: string }

const append = (chat: Chat, message: Omit<Message, 'id'>): Chat => ({
  ...chat,
  when: 'Now',
  messages: [...chat.messages, { ...message, id: chat.messages.length }],
})

function reduce(state: State, action: Action): State {
  const update = (change: (chat: Chat) => Chat) =>
    state.chats.map((chat) => (chat.id === action.id ? change(chat) : chat))
  switch (action.type) {
    case 'open':
      return {
        ...state,
        open: action.id,
        chats: update((chat) => (chat.unread ? { ...chat, unread: 0 } : chat)),
      }
    case 'send':
      return {
        ...state,
        pulse: state.pulse + 1,
        chats: update((chat) => append(chat, { text: action.text })),
      }
    case 'typing':
      return { ...state, chats: update((chat) => ({ ...chat, typing: true })) }
    case 'reply':
      return {
        ...state,
        pulse: state.pulse + 1,
        chats: update((chat) => ({
          ...append(chat, {
            from: chat.person,
            text: chat.replies[Math.min(chat.replied, chat.replies.length - 1)]!,
          }),
          typing: false,
          replied: chat.replied + 1,
          unread: chat.id === state.open ? 0 : chat.unread + 1,
        })),
      }
  }
}

export function useChats() {
  const [state, dispatch] = useReducer(reduce, null, () => {
    const chats = demoChats()
    return { chats, open: chats[0]!.id, pulse: 0 }
  })
  const open = useCallback((id: string) => dispatch({ type: 'open', id }), [])
  const send = useCallback((id: string, text: string) => {
    dispatch({ type: 'send', id, text })
    setTimeout(() => dispatch({ type: 'typing', id }), 600)
    setTimeout(() => dispatch({ type: 'reply', id }), 2200)
  }, [])
  return { ...state, openChat: open, send }
}
