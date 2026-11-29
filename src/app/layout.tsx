import './globals.css'

import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { Suspense } from 'react'

import { SpeedInsights } from '@vercel/speed-insights/next'
import { getMessages, getTranslations } from 'next-intl/server'

import { InstantReveal } from '@/components/layout/instant-reveal'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { PwaInstallPrompt } from '@/components/layout/pwa-install-prompt'
import { I18nProvider } from '@/components/providers/i18n'
import { MotionProvider } from '@/components/providers/motion'
import { SearchParamsProvider } from '@/components/providers/search-params'
import { SettingsProvider } from '@/components/providers/settings'
import { ThemeProvider } from '@/components/providers/theme'
import { Toaster } from '@/components/ui/toaster'
import { getLocaleCookie } from '@/lib/cookie-store'
import { DEFAULT_LOCALE, pickMessages } from '@/lib/i18n'
import { MESSAGE_SCOPES } from '@/lib/message-scopes'
import { APP_NAME, appTitle, metadata } from '@/lib/metadata'
import { loadSettings } from '@/lib/settings'
import { cn, publicFile, serializeJsonLd } from '@/lib/utils'

export const generateMetadata = async () => {
  const t = await getTranslations('Metadata')

  return {
    ...metadata,
    description: t('description'),
    keywords: t('keywords'),
    title: {
      default: APP_NAME,
      template: appTitle('%s'),
    },
  }
}

export { viewport } from '@/lib/metadata'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const AppLayoutContent = async ({ children }: LayoutProps<'/'>) => {
  const locale = (await getLocaleCookie()) ?? DEFAULT_LOCALE
  const [messages, settings] = await Promise.all([getMessages({ locale }), loadSettings()])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Page',
    name: messages.Metadata.title,
    description: messages.Metadata.description,
    image: publicFile('/og-image.png'),
  }

  return (
    <html
      className={cn(geistSans.variable, bricolage.variable, geistMono.variable)}
      lang={locale}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <InstantReveal />
        <SearchParamsProvider>
          <I18nProvider locale={locale} messages={pickMessages(messages, MESSAGE_SCOPES.root)}>
            <SettingsProvider settings={settings}>
              <ThemeProvider>
                <MotionProvider>
                  {children}
                  <Toaster />
                  <PwaInstallPrompt />
                </MotionProvider>
              </ThemeProvider>
            </SettingsProvider>
          </I18nProvider>
        </SearchParamsProvider>
        {process.env.NODE_ENV === 'production' && (
          <>
            {process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN && (
              <Script
                data-cf-beacon={JSON.stringify({ token: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN })}
                src="https://static.cloudflareinsights.com/beacon.min.js"
                strategy="afterInteractive"
              />
            )}
            <SpeedInsights />
          </>
        )}
        <Script id="jsonLd" type="application/ld+json">
          {serializeJsonLd(jsonLd)}
        </Script>
      </body>
    </html>
  )
}

const AppLayoutFallback = () => (
  <html lang={DEFAULT_LOCALE}>
    <body aria-busy>
      <LoadingFallback label={null} size="full" />
    </body>
  </html>
)

const AppLayout = (props: LayoutProps<'/'>) => (
  <Suspense fallback={<AppLayoutFallback />}>
    <AppLayoutContent {...props} />
  </Suspense>
)

export default AppLayout
