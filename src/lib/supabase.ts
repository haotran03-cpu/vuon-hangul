import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Đọc key từ file .env.local. Chưa điền key → supabase = null → game chạy chế độ khách (lưu trên máy).
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  url && key && !url.includes("xxxx") ? createClient(url, key) : null;
