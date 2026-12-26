import type { OneProjectOptions } from 'one'

export default {
  app: { name: 'One Messages' },
  web: { defaultRenderMode: 'spa' },
  skipEnv: true,
} satisfies OneProjectOptions
