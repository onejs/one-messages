import { defineDesktop } from 'one/desktop'

export default defineDesktop({
  windows: {
    main: {
      route: '/',
      size: [980, 680],
      minSize: [720, 420],
      titleBar: 'content',
      restore: false,
    },
  },
  lastWindowClosed: 'quit',
})
