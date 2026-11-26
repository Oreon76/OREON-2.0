import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('foundation', 'routes/foundation.tsx'),
  route('sitemap.xml', 'routes/sitemap[.]xml.ts'),
  route('robots.txt', 'routes/robots[.]txt.ts'),
  route('ru/*', 'routes/ru-redirect.tsx'),
  route('en', 'routes/en-layout.tsx', [
    index('routes/en-home.tsx'),
    route('foundation', 'routes/en-foundation.tsx'),
    route('*', 'routes/en-not-found.tsx'),
  ]),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
