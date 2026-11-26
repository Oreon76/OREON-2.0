import { redirect } from 'react-router'
import type { LoaderFunctionArgs } from 'react-router'

/**
 * Russian is the primary locale and lives at `/`.
 * `/ru` (and any `/ru/...` path) is only an alias for convenience.
 */
export function loader({ params }: LoaderFunctionArgs) {
  const rest = params['*']
  return redirect(rest ? `/${rest}` : '/')
}
