import { createClient } from '@supabase/supabase-js';

// Load Supabase URL and Publishable/Anon key from environment variables (or fall back to the user's provided credentials)
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://htbegifbndncnuslzinf.supabase.co';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable_yiSIoVaExho1LeP7-i6F4g_xb8GfvXa';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

