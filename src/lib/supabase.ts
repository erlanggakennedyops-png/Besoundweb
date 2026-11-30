import { createClient } from '@supabase/supabase-js';
// Public Supabase project settings. Environment variables override these defaults on Vercel.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://awgmpmitmicvovxkucwa.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_wfhyIDcvbzBSeDh6cJxb_w_h9GUxxL';
export const supabase = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
export type Song = { id: number; title: string; artist: string; audio_url: string; cover_url: string | null; lyrics: string | null };
