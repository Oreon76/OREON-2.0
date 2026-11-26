import type { ReactNode } from 'react'
import type { LoaderFunctionArgs } from 'react-router'
import { Links, Meta, Scripts, ScrollRestoration, useLocation } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { MotionProvider } from '@/features/motion'
import { getLocaleFromPath, LocaleProvider } from '@/i18n'
import { assetUrl } from '@/lib/assetUrl'
import '@/styles/global.css'

export function loader({ request }: LoaderFunctionArgs) {
  return { origin: new URL(request.url).origin }
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#08090a" />
        <meta name="color-scheme" content="dark" />
        <meta name="application-name" content="OREON" />
        <meta name="apple-mobile-web-app-title" content="OREON" />
        <link rel="icon" href={assetUrl('/favicon.svg')} type="image/svg+xml" />
        <link
          rel="icon"
          href={assetUrl('/brand/oreon-touch.png')}
          type="image/png"
          sizes="180x180"
        />
        <link rel="apple-touch-icon" href={assetUrl('/brand/oreon-touch.png')} />
        <link rel="manifest" href={assetUrl('/site.webmanifest')} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)

  return (
    <LocaleProvider locale={locale}>
      <MotionProvider>
        <RootLayout />
      </MotionProvider>
    </LocaleProvider>
  )
}
