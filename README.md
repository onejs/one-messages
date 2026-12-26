# One Messages

One Messages is a macOS desktop chat app built with [One](https://github.com/onejs/one) and React, ported from [Blood Messages](https://github.com/peterpme/blood-messages) for macOS desktop benchmarking.

It renders the same dark theme, sidebar search, keyboard shortcuts (`Cmd+1` through `Cmd+7`), animated drip layer, simulated replies, and the 10,000-message `10,000 Echoes` conversation using `UI.VirtualList` and compiled `style()` classes.

## Run on macOS

Install the [One CLI](https://onestack.dev), then install dependencies and start the macOS app:

```sh
curl -fsSL https://onestack.dev/install.sh | sh
bun install
bun run dev
```

To build a release macOS `.app` bundle:

```sh
bun run build
```

To typecheck and verify the project:

```sh
bun run check
```

To run the same code in a browser:

```sh
bun run web
```

## Project layout

- `routes/index.tsx`: main window layout and `Cmd+1` through `Cmd+7` chat shortcuts
- `routes/_desktop.ts`: macOS window size and title bar configuration
- `routes/_commands.ts`: menu bar commands and keyboard shortcuts
- `components/Conversation.tsx`: conversation header, `UI.VirtualList` transcript, typing indicator, and composer
- `components/Sidebar.tsx`: searchable chat list
- `components/Bubble.tsx`: grouped message bubbles
- `components/Composer.tsx`: per-chat drafts and message input
- `components/Drips.tsx`: animated drip overlay
- `chat/demo.ts`: demo conversations including the 10,000-message thread
- `chat/useChats.ts`: chat state and simulated replies
