import { type NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD, type PHASE_TYPE } from 'next/constants'

import { withSentryConfig } from '@sentry/nextjs/config'
import nextIntl from 'next-intl/plugin'
import z from 'zod'

import { type dependencies } from './package.json'

type Dependency = keyof typeof dependencies

interface TypedNextConfig extends Omit<NextConfig, 'experimental' | 'serverExternalPackages'> {
  serverExternalPackages?: Dependency[]
  experimental?: NextConfig['experimental'] & {
    optimizePackageImports?: Dependency[]
  }
}

const envSchema = z.object({
  APP_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().regex(/^[A-Za-z0-9+/]{43}=$/u),
  CRON_SECRET: z.string().min(16).optional(),
  DATABASE_URL: z
    .string()
    .startsWith('postgresql://')
    .refine(
      url => url.includes('@localhost') || url.includes('@127.0.0.1') || url.includes('sslmode=require'),
      'DATABASE_URL must include sslmode=require or point at localhost'
    ),
  GEMINI_API_KEY: z.string().min(1).optional(),
  GEMINI_MODEL: z.string().min(1).optional(),
  MAIL_TRANSPORT: z.enum(['smtp', 'log', 'mailpit']).optional(),
  NEXT_PUBLIC_CF_ANALYTICS_TOKEN: z.string().min(1).optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.url().optional(),
  NEXT_PUBLIC_SENTRY_ENVIRONMENT: z.enum(['qa', 'preview', 'production']).optional(),
  R2_ACCOUNT_ID: z.string().regex(/^[0-9a-f]{32}$/u),
  R2_ACCESS_KEY_ID: z.string().regex(/^[0-9a-f]{32}$/u),
  R2_SECRET_ACCESS_KEY: z.string().regex(/^[0-9a-f]{64}$/u),
  R2_ENDPOINT: z.url().optional(),
  R2_BUCKET_NAME: z.string().regex(/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/u),
  R2_PUBLIC_URL: z.url(),
  SENTRY_AUTH_TOKEN: z.string().min(1).optional(),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.enum(['25', '465', '587']),
  SMTP_SENDER: z.string().min(1),
  SMTP_USER: z.email(),
  SMTP_PASSWORD: z.string().min(1),
  VERCEL_ENV: z.enum(['development', 'preview', 'production']).optional(),
  VERCEL_URL: z.string().min(1).optional(),
})

if (!process.env.SKIP_ENV_VALIDATION) {
  envSchema.parse(process.env)
  if (process.env.VERCEL_ENV === 'production' && !process.env.CRON_SECRET) {
    throw new Error('CRON_SECRET is required in production')
  }
}

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envSchema> {}
  }
}

const hostname = URL.parse(process.env.R2_PUBLIC_URL ?? '')?.hostname
const r2PublicOrigin = URL.parse(process.env.R2_PUBLIC_URL ?? '')?.origin
const r2UploadOrigin = URL.parse(
  process.env.R2_ENDPOINT ?? `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`
)?.origin
const connectSources = [
  "'self'",
  r2UploadOrigin,
  r2PublicOrigin,
  'https://*.ingest.de.sentry.io',
  'https://cloudflareinsights.com',
].filter(Boolean)
const imageSources = ["'self'", 'data:', 'blob:', r2PublicOrigin].filter(Boolean)
const remotePatterns = hostname ? [{ protocol: 'https', hostname } as const] : []

const headers =
  (isDevServer: boolean): NextConfig['headers'] =>
  () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${isDevServer ? " 'unsafe-eval'" : ''}`,
            "style-src 'self' 'unsafe-inline'",
            `img-src ${imageSources.join(' ')}`,
            "font-src 'self' data:",
            "media-src 'self' blob: https:",
            "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.dailymotion.com https://player.youku.com https://coub.com",
            `connect-src ${connectSources.join(' ')}`,
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "object-src 'none'",
            "worker-src 'self' blob:",
          ].join('; '),
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        ...(process.env.VERCEL_ENV === 'preview' ? [{ key: 'X-Robots-Tag', value: 'noindex' }] : []),
      ],
    },
    {
      source: '/api/v1/manifest',
      headers: [
        {
          key: 'cache-control',
          value: 'public, max-age=3600, s-maxage=3600',
        },
      ],
    },
  ]

const nextConfig: TypedNextConfig = {
  agentRules: false,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: false,
  redirects: () => [
    {
      source: '/',
      destination: '/dashboard',
      permanent: true,
    },
    {
      source: '/help',
      destination: '/docs',
      permanent: false,
    },
    {
      source: '/admin/translations',
      destination: '/translations',
      permanent: false,
    },
  ],
  outputFileTracingIncludes: {
    '/**': ['./public/certificate/**', './public/fonts/roboto/**', './content/legal/**', './messages/**'],
  },
  serverExternalPackages: ['qrcode'],
  typedRoutes: true,
  images: { remotePatterns },
  experimental: {
    optimizePackageImports: [
      '@dnd-kit/core',
      '@dnd-kit/sortable',
      '@dnd-kit/utilities',
      'cmdk',
      'motion',
      'nuqs',
      'react-day-picker',
      'react-hook-form',
    ],
    staleTimes: { dynamic: 30 },
    turbopackFileSystemCacheForDev: true,
    turbopackGc: true,
    turbopackMemoryEviction: 'auto',
    turbopackFileSystemCacheForBuild: true,
    sri: { algorithm: 'sha256' },
  },
}

const createNextConfig = (phase: PHASE_TYPE) => {
  const isDevServer = phase === PHASE_DEVELOPMENT_SERVER
  const isProdBuild = phase === PHASE_PRODUCTION_BUILD
  const allowedDevOrigins = isDevServer ? [new URL(process.env.APP_URL).host] : undefined
  const showCatalog = isDevServer || process.env.VERCEL_ENV === 'preview'
  const tsconfigPath = isProdBuild ? 'tsconfig.build.json' : 'tsconfig.json'

  const plugins = [
    nextIntl({
      requestConfig: './src/i18n.ts',
      experimental: {
        messages: {
          path: './messages',
          locales: 'infer',
          format: 'json',
          precompile: !isDevServer,
        },
      },
    }),
  ]

  const config = plugins.reduce<NextConfig>((current, next) => next(current), {
    ...nextConfig,
    allowedDevOrigins,
    pageExtensions: ['tsx', 'ts', 'jsx', 'js', ...(showCatalog ? ['dev.tsx'] : [])],
    headers: headers(isDevServer),
    reactCompiler: !isDevServer,
    typescript: {
      tsconfigPath,
    },
  })

  if (isDevServer) return config

  const deployEnv = process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT
  const deploy = deployEnv && {
    env: deployEnv,
    url: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  }

  return withSentryConfig(config, {
    authToken: process.env.SENTRY_AUTH_TOKEN,
    bundleSizeOptimizations: {
      excludeDebugStatements: true,
      excludeReplayIframe: true,
      excludeReplayShadowDom: true,
      excludeReplayWorker: true,
      excludeTracing: true,
    },
    org: 'guello',
    project: 'glore',
    release: deploy ? { deploy } : undefined,
    silent: !process.env.SENTRY_AUTH_TOKEN,
    sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
    telemetry: false,
    widenClientFileUpload: true,
  })
}

export default createNextConfig
