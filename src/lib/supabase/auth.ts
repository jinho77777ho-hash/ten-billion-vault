import type { SupabaseClient } from "@supabase/supabase-js";

export async function getRequiredUserId(supabase: SupabaseClient) {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    location.href = "/login";
    return null;
  }

  return data.user.id;
}

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
