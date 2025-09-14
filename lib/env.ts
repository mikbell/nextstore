// lib/env.ts
import { z } from "zod"

// ====================================
// ENVIRONMENT VALIDATION SCHEMA
// ====================================

const envSchema = z.object({
  // Node environment
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  
  // App configuration
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_NAME: z.string().default("MyStore"),
  
  // Database
  DATABASE_URL: z.string().min(1, "DATABASE_URL è obbligatorio"),
  
  // Optional services
  CLOUDINARY_URL: z.string().optional(),
  UPLOADTHING_SECRET: z.string().optional(),
  UPLOADTHING_APP_ID: z.string().optional(),
  
  // Analytics (optional)
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  NEXT_PUBLIC_GTM_ID: z.string().optional(),
  
  // Feature flags
  NEXT_PUBLIC_ENABLE_WISHLIST: z.string().optional(),
  NEXT_PUBLIC_ENABLE_REVIEWS: z.string().optional(),
  NEXT_PUBLIC_ENABLE_NOTIFICATIONS: z.string().optional(),
  NEXT_PUBLIC_ENABLE_ANALYTICS: z.string().optional(),
  
  // Security
  NEXTAUTH_SECRET: z.string().optional(),
  NEXTAUTH_URL: z.string().url().optional(),
  
  // Email (for future implementation)
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  
  // Payment (for future implementation)
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  
  // Cache
  REDIS_URL: z.string().optional(),
})

// ====================================
// ENVIRONMENT VALIDATION
// ====================================

let env: z.infer<typeof envSchema>

try {
  env = envSchema.parse(process.env)
} catch (error) {
  if (error instanceof z.ZodError) {
    const missingVars = error.errors
      .map((err) => err.path.join("."))
      .join(", ")
    throw new Error(`❌ Variabili d'ambiente mancanti o non valide: ${missingVars}`)
  }
  throw error
}

export { env }

// ====================================
// ENVIRONMENT UTILITIES
// ====================================

export const isDev = env.NODE_ENV === "development"
export const isProd = env.NODE_ENV === "production"
export const isTest = env.NODE_ENV === "test"

export const getBaseUrl = () => {
  if (isProd) return env.NEXT_PUBLIC_APP_URL
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return env.NEXT_PUBLIC_APP_URL
}

// ====================================
// DATABASE CONFIGURATION
// ====================================

export const dbConfig = {
  url: env.DATABASE_URL,
  // Additional database configuration can be added here
}

// ====================================
// ANALYTICS CONFIGURATION
// ====================================

export const analyticsConfig = {
  googleAnalyticsId: env.NEXT_PUBLIC_GA_ID,
  googleTagManagerId: env.NEXT_PUBLIC_GTM_ID,
  enabled: env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && isProd,
}

// ====================================
// EMAIL CONFIGURATION
// ====================================

export const emailConfig = {
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  user: env.SMTP_USER,
  pass: env.SMTP_PASS,
  enabled: !!(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS),
}

// ====================================
// PAYMENT CONFIGURATION
// ====================================

export const paymentConfig = {
  stripe: {
    secretKey: env.STRIPE_SECRET_KEY,
    publishableKey: env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET,
    enabled: !!(env.STRIPE_SECRET_KEY && env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
  },
}

// ====================================
// UPLOAD CONFIGURATION
// ====================================

export const uploadConfig = {
  uploadthing: {
    secret: env.UPLOADTHING_SECRET,
    appId: env.UPLOADTHING_APP_ID,
    enabled: !!(env.UPLOADTHING_SECRET && env.UPLOADTHING_APP_ID),
  },
  cloudinary: {
    url: env.CLOUDINARY_URL,
    enabled: !!env.CLOUDINARY_URL,
  },
}

// ====================================
// CACHE CONFIGURATION
// ====================================

export const cacheConfig = {
  redis: {
    url: env.REDIS_URL,
    enabled: !!env.REDIS_URL,
  },
}

// ====================================
// FEATURE FLAGS
// ====================================

export const featureFlags = {
  wishlist: env.NEXT_PUBLIC_ENABLE_WISHLIST === "true",
  reviews: env.NEXT_PUBLIC_ENABLE_REVIEWS === "true",
  notifications: env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS === "true",
  analytics: env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
}

// ====================================
// VALIDATION HELPERS
// ====================================

export function requireEnv(key: keyof typeof env, message?: string): string {
  const value = env[key]
  if (!value) {
    throw new Error(message || `Variabile d'ambiente ${key} è obbligatoria`)
  }
  return value as string
}

export function getEnvOrDefault<T>(key: keyof typeof env, defaultValue: T): string | T {
  const value = env[key]
  return value || defaultValue
}
