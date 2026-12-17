/**
 * Vercel preview deployments don't get the Supabase settings that production
 * has, so the /order pages can't read cook listings there. In that case the
 * pages render their empty state instead of failing the whole build.
 *
 * Production (VERCEL_ENV === "production") never takes this path: a missing
 * setting there should still fail the build loudly.
 */
export function isUnconfiguredPreview(env: NodeJS.ProcessEnv = process.env): boolean {
  if (env.VERCEL_ENV === "production") return false;
  return !env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}
