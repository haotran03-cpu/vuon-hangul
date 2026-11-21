import { supabase } from "../lib/supabase";
import { migrate, newGame, type SaveData } from "./gameState";

// ---------- Lưu trên máy (chế độ khách + bản sao dự phòng) ----------

// Mỗi tài khoản một ngăn riêng; khách dùng ngăn "guest".
const localKey = (userId = "guest") => `vuon-hangul-save-v1:${userId}`;

export function loadLocal(userId?: string): SaveData {
  try {
    const raw = localStorage.getItem(localKey(userId));
    if (raw) return migrate(JSON.parse(raw));
  } catch { /* save hỏng → chơi lại từ đầu */ }
  return newGame();
}

export function saveLocal(s: SaveData, userId?: string) {
  try { localStorage.setItem(localKey(userId), JSON.stringify(s)); } catch { /* bộ nhớ đầy */ }
}

export const hasProgress = (s: SaveData) => s.harvests > 0 || Object.keys(s.words).length > 0;

// ---------- Lưu trên Supabase (đã đăng nhập) ----------

export async function loadCloud(userId: string): Promise<SaveData | null> {
  const { data, error } = await supabase!.from("saves").select("data").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data ? migrate(data.data) : null;
}

// Gom nhiều thay đổi liên tiếp thành 1 lần ghi (debounce 1,5 giây) để đỡ tốn request.
export function makeCloudSaver(userId: string) {
  let pending: SaveData | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function flush() {
    clearTimeout(timer);
    if (!pending) return;
    const data = pending;
    pending = null;
    const { error } = await supabase!
      .from("saves")
      .upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
    if (error) console.error("Lưu cloud lỗi:", error.message);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush();
  });

  return {
    save(s: SaveData) {
      saveLocal(s, userId);
      pending = s;
      clearTimeout(timer);
      timer = setTimeout(flush, 1500);
    },
    flush,
  };
}
