/**
 * Newsletter service boundary.
 *
 * The form is ready for a real mailing provider, but it never pretends that a
 * subscription happened. Set `VITE_NEWSLETTER_ENDPOINT` to a server endpoint
 * that accepts:
 *
 *   POST /newsletter
 *   Content-Type: application/json
 *   { "email": "you@example.com", "source": "oreon-homepage" }
 *
 * Any 2xx response means success. The endpoint must allow CORS from the site.
 * Without the variable the form returns `unconfigured` and shows an honest
 * message instead of a fake success state.
 */
export type NewsletterResult =
  | { ok: true }
  | { ok: false; reason: 'unconfigured' | 'network' | 'server' }

const endpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT?.trim()

export async function subscribeToNewsletter(
  email: string,
): Promise<NewsletterResult> {
  if (!endpoint) {
    return { ok: false, reason: 'unconfigured' }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12_000)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        source: 'oreon-homepage',
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      return { ok: false, reason: 'server' }
    }

    return { ok: true }
  } catch {
    return { ok: false, reason: 'network' }
  } finally {
    clearTimeout(timeout)
  }
}
