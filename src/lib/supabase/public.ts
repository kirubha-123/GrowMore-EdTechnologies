import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv } from "./config";

/**
 * Creates a stateless, cookie-free Supabase anon client for reading published
 * public content safely during static generation and SSR without calling cookies().
 */
export function createPublicSupabaseClient() {
  const { url, anonKey } = getSupabasePublicEnv();
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
