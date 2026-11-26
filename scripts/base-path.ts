/**
 * Normalize the deploy base path for Vite and React Router.
 * `/` for root/user-site/custom-domain deploys, `/repo/` for GitHub project pages.
 */
export function normalizeBase(
  value: string | undefined = process.env.VITE_BASE_PATH,
): string {
  if (!value || value === '/') return '/'

  const withLeading = value.startsWith('/') ? value : `/${value}`
  const trimmed = withLeading.replace(/\/+$/, '')
  return trimmed ? `${trimmed}/` : '/'
}

/** React Router basename: `/repo` or `/`. */
export function getBasename(
  value: string | undefined = process.env.VITE_BASE_PATH,
): string {
  const base = normalizeBase(value)
  return base === '/' ? '/' : base.slice(0, -1)
}
