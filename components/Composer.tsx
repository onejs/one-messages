import { style } from 'one'
import * as UI from 'one/ui'
import { useEffect, useRef, useState } from 'react'

const pill = style({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  height: 34,
  flexShrink: 0,
  boxSizing: 'border-box',
  margin: '11px 16px',
  padding: '0 4px 0 14px',
  border: '1px solid var(--dried)',
  borderRadius: 17,
})

const field = style({
  flex: 1,
  height: 28,
  padding: 0,
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  color: 'var(--bone)',
  fontSize: 13.5,
})

const sendButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 26,
  height: 26,
  padding: 0,
  border: 'none',
  borderRadius: 13,
})

export function Composer({
  chatId,
  onSend,
}: {
  chatId: string
  onSend: (id: string, text: string) => void
}) {
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const input = useRef<HTMLInputElement>(null)
  const draft = drafts[chatId] ?? ''
  const text = draft.trim()

  useEffect(() => input.current?.focus(), [chatId])

  const setDraft = (next: string) => setDrafts((all) => ({ ...all, [chatId]: next }))
  const send = () => {
    if (!text) return
    onSend(chatId, text)
    setDraft('')
  }

  return (
    <div {...pill}>
      <UI.Input
        ref={input}
        value={draft}
        onValueChange={setDraft}
        onKeyDown={(event) => event.key === 'Enter' && send()}
        placeholder="Write in blood…"
        {...field}
      />
      <button
        type="button"
        aria-label="Send"
        onClick={send}
        className={sendButton.className}
        style={{
          backgroundColor: text ? 'var(--fresh)' : 'var(--clot)',
          color: text ? 'var(--bone)' : 'var(--bone-40)',
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 12V2M2.5 6.5L7 2l4.5 4.5" />
        </svg>
      </button>
    </div>
  )
}
