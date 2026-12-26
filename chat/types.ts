export type Person = { name: string; initials: string; color: string }

// a message without a sender is mine
export type Message = { id: number; from?: Person; text: string }

export type Chat = {
  id: string
  title: string
  person: Person
  group?: boolean
  when: string
  unread: number
  typing: boolean
  replies: string[]
  replied: number
  messages: Message[]
}
