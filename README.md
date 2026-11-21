# 🌱 Vườn Hangul – Học tiếng Hàn bằng nông trại

Web game pixel: đi lại trên nông trại, **gieo hạt → chờ cây lớn → thu hoạch ra 1 từ tiếng Hàn mới**, rồi ôn trong **Kho Từ** theo hệ **Leitner 7 hộp**. Có đăng nhập (Supabase) để lưu tiến độ lên mạng, hoặc chơi thử ở chế độ khách.

## Chạy trên máy (VS Code)

```bash
npm install      # lần đầu, hoặc khi package.json thay đổi
npm run dev      # mở http://localhost:5173
```

Điều khiển: phím mũi tên / WASD, joystick (điện thoại), hoặc chạm thẳng vào ô đất / quầy để nhân vật tự đi tới. Đứng cạnh vật thể rồi bấm **nút vàng** hoặc **Space**.

Muốn test nhanh: sửa `GROW_MS` trong `src/logic/config.ts` để cây chín nhanh hơn.

## Bật đăng nhập (Supabase)

Chưa làm bước này thì game vẫn chạy ở **chế độ khách** (lưu trên trình duyệt).

1. Vào https://supabase.com → **New project** (region Singapore). Chờ project khởi tạo xong.
2. **SQL Editor → New query**, dán toàn bộ file `supabase/schema.sql`, bấm **Run**.
3. **Authentication → Sign In / Providers → Email**: để bật. Khi đang thử nghiệm, có thể tắt **Confirm email** để đăng ký xong là vào được ngay (gói miễn phí giới hạn số email gửi mỗi giờ).
4. **Project Settings → API**: copy *Project URL* và *anon / publishable key*.
5. Trong VS Code, copy file `.env.example` thành `.env.local` và điền 2 giá trị đó.
6. Tắt `npm run dev` (Ctrl + C) và chạy lại. Màn đăng nhập sẽ hiện ra.

Lần đầu đăng nhập, tiến độ đang chơi ở chế độ khách sẽ được chuyển sang tài khoản.

## Phát hành lên web (Vercel)

1. Đẩy code lên GitHub (VS Code → Source Control → *Publish to GitHub*). File `.env.local` **không** bị đẩy lên (đã có trong `.gitignore`).
2. https://vercel.com → **Add New → Project** → chọn repo → mục **Environment Variables** thêm `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` → **Deploy**.
3. Copy domain Vercel (vd `vuon-hangul.vercel.app`), vào Supabase **Authentication → URL Configuration**: đặt *Site URL* = domain đó, thêm vào *Redirect URLs*.
4. Mở link trên điện thoại → *Thêm vào Màn hình chính* để cài như app (PWA).

## Cấu trúc thư mục

| Thư mục / file | Vai trò |
| --- | --- |
| `src/data/vocab_zone1.json` | 90 từ, 6 chủ đề × 3 gói, có câu ví dụ |
| `src/data/words.ts` | Đọc JSON → danh sách gói/từ |
| `src/logic/config.ts` | Mọi con số cân bằng game (thời gian lớn, giá, thưởng) |
| `src/logic/srs.ts` | Leitner 7 hộp |
| `src/logic/gameState.ts`, `store.ts`, `actions.ts` | Save game, kho trạng thái, hành động (gieo, thu hoạch, mua…) |
| `src/logic/storage.ts` | Lưu trên máy / lưu Supabase |
| `src/game/` | Phaser: bản đồ, nhân vật, ruộng, hình pixel vẽ bằng code |
| `src/ui/` | React: HUD, joystick, Shop Hạt, Kho Từ, ôn tập, đăng nhập |
| `supabase/schema.sql` | Bảng `saves` + Row Level Security |
