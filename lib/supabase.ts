import { createBrowserClient } from "@supabase/ssr";

// =============================================================================
// Supabase Client — Browser Singleton
// =============================================================================

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/** Returns true when valid Supabase credentials are configured */
export const isSupabaseConfigured = (): boolean => {
    return !!(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith("https://"));
};

/** Singleton Supabase client for browser usage */
export const supabase = isSupabaseConfigured()
    ? createBrowserClient(supabaseUrl, supabaseAnonKey)
    : null;

// =============================================================================
// Helper: get Supabase client or throw
// =============================================================================
export function getSupabaseClient() {
    if (!supabase) {
        throw new Error(
            "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
        );
    }
    return supabase;
}
