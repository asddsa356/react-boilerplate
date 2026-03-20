import { z } from 'zod/v4';

/**
 * Runtime environment validation with Zod.
 * Fails fast on startup if required env vars are missing — prevents
 * cryptic runtime errors in production.
 */
const envSchema = z.object({
  VITE_API_URL: z.url().default('http://localhost:8080/api'),
  VITE_APP_NAME: z.string().default('React Enterprise Boilerplate'),
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
});

// Validate at module load — crash early, not at first API call
export const env = envSchema.parse(import.meta.env);
