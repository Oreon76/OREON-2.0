const baseUrl = import.meta.env.BASE_URL || '/'

/**
 * Prefix a public asset with the Vite base path so the same build works at
 * `/` and at a GitHub Pages project path such as `/OREON-2.0/`.
 */
export function assetUrl(path: string): string {
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${baseUrl}${normalized}`
}
