import { useState } from "react";
import { supabase } from "../lib/supabase";

const ERR_VI: Record<string, string> = {
  "Invalid login credentials": "Sai email hoặc mật khẩu.",
  "Email not confirmed": "Email chưa được xác nhận, hãy mở hộp thư và bấm link xác nhận.",
  "User already registered": "Email này đã có tài khoản, hãy chuyển sang Đăng nhập.",
};

export function Login({ onGuest }: { onGuest: () => void }) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const res = mode === "login"
      ? await supabase!.auth.signInWithPassword({ email, password })
      : await supabase!.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
    setBusy(false);
    if (res.error) return setMsg(ERR_VI[res.error.message] ?? res.error.message);
    if (mode === "signup" && !res.data.session) setMsg("Đã tạo tài khoản! Mở email và bấm link xác nhận, rồi quay lại đăng nhập.");
    // Đăng nhập thành công → Root tự chuyển vào game qua onAuthStateChange.
  }

  return (
    <div className="login-screen">
      <form className="panel login" onSubmit={submit}>
        <div className="login-logo">🌱</div>
        <h1>Vườn Hangul</h1>
        <p className="muted center">Trồng cây, thu hoạch từ vựng tiếng Hàn</p>

        <div className="filters">
          <button type="button" className={`chip ${mode === "login" ? "active" : ""}`} onClick={() => setMode("login")}>Đăng nhập</button>
          <button type="button" className={`chip ${mode === "signup" ? "active" : ""}`} onClick={() => setMode("signup")}>Đăng ký</button>
        </div>

        <input className="search" type="email" required placeholder="Email" autoComplete="email"
          value={email} onChange={e => setEmail(e.target.value)} />
        <input className="search" type="password" required minLength={6} placeholder="Mật khẩu (ít nhất 6 ký tự)"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password} onChange={e => setPassword(e.target.value)} />

        <button className="btn-primary full" disabled={busy}>
          {busy ? "Đang xử lý…" : mode === "login" ? "Vào nông trại" : "Tạo tài khoản"}
        </button>
        {msg && <p className="login-msg">{msg}</p>}

        <button type="button" className="btn-link" onClick={onGuest}>Chơi thử không cần tài khoản →</button>
      </form>
    </div>
  );
}
