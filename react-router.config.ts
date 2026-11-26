import type { Config } from '@react-router/dev/config'
import { getBasename } from './scripts/base-path'

export default {
  ssr: true,
  basename: getBasename(),
  routeDiscovery: { mode: 'initial' },
  prerender: ['/', '/foundation', '/en', '/en/foundation'],
} satisfies Config
