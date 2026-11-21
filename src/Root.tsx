import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import App from "./App";
import { Login } from "./ui/Login";
import { supabase } from "./lib/supabase";
import { newGame } from "./logic/gameState";
import { initStore } from "./logic/store";
import { hasProgress, loadCloud, loadLocal, makeCloudSaver, saveLocal } from "./logic/storage";

type Phase =
  | { kind: "loading" }
  | { kind: "login" }
  | { kind: "game"; account: string; guest: boolean; warning?: string };

function startGuest(): Phase {
  initStore(loadLocal(), s => saveLocal(s));
  return { kind: "game", account: "Khách", guest: true };
}

export function Root() {
  const [phase, setPhase] = useState<Phase>(() => (supabase ? { kind: "loading" } : startGuest()));
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [guestChosen, setGuestChosen] = useState(false);
  const saverRef = useRef<ReturnType<typeof makeCloudSaver> | null>(null);

  // 1) Nghe trạng thái đăng nhập. Supabase gọi ngay lần đầu với phiên hiện tại (nếu có).
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  // 2) Có phiên → tải save từ cloud. Không phiên → màn đăng nhập (hoặc chơi khách).
  //    Tách khỏi callback trên vì Supabase khuyên không gọi API khác ngay trong onAuthStateChange.
  useEffect(() => {
    if (!supabase || session === undefined) return;
    if (!session) {
      setPhase(guestChosen ? startGuest() : { kind: "login" });
      return;
    }
    let cancelled = false;
    (async () => {
      const uid = session.user.id;
      let warning: string | undefined;
      let data = await loadCloud(uid).catch(err => {
        warning = `Không tải được dữ liệu từ máy chủ (${err.message}). Đang dùng bản lưu trên máy.`;
        return loadLocal(uid);
      });
      if (!data) {
        // Lần đầu đăng nhập: chuyển tiến độ chơi thử (nếu có) sang tài khoản.
        const guest = loadLocal();
        data = hasProgress(guest) ? guest : newGame();
      }
      if (cancelled) return;
      const saver = makeCloudSaver(uid);
      saverRef.current = saver;
      initStore(data, saver.save);
      saver.save(data);
      setPhase({ kind: "game", account: session.user.email ?? "Người chơi", guest: false, warning });
    })();
    return () => { cancelled = true; };
  }, [session, guestChosen]);

  async function logout() {
    await saverRef.current?.flush();
    await supabase?.auth.signOut();
    window.location.reload();
  }

  if (phase.kind === "loading") return <div className="login-screen"><p className="loading">🌱 Đang tải nông trại…</p></div>;
  if (phase.kind === "login") return <Login onGuest={() => setGuestChosen(true)} />;
  return (
    <App account={phase.account} guest={phase.guest} canLogin={!!supabase} warning={phase.warning}
      onLogin={() => { setGuestChosen(false); setPhase({ kind: "login" }); }}
      onLogout={logout} />
  );
}
