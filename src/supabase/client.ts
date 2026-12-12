import 'dotenv/config';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | undefined;

/**
 * Returns a shared Supabase client.
 *
 * Key priority: SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY
 * (server-side, bypasses RLS), then SUPABASE_PUBLISHABLE_KEY /
 * SUPABASE_ANON_KEY (subject to RLS policies).
 */
export function getSupabaseClient(): SupabaseClient {
  if (client) {
    return client;
  }

  const url = process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      'Missing Supabase configuration: set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY ' +
        '(or SUPABASE_ANON_KEY / SUPABASE_SECRET_KEY) in .env. See .env.example.',
    );
  }

  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
