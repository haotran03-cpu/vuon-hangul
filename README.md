# 🌱 Vườn Hangul – Học tiếng Hàn bằng nông trại

Web game pixel: đi lại trên nông trại, **gieo hạt (9 loại cây) → 30–90 giây → thu hoạch ra 3 từ tiếng Hàn**, rồi ôn trong **Kho Từ** theo hệ **Leitner 7 hộp**. Mỗi từ có phát âm chuẩn (cách đọc thực tế), câu ví dụ và nút mở **từ điển Naver**. Có đăng nhập (Supabase) để lưu tiến độ lên mạng, hoặc chơi thử ở chế độ khách.

**🏫 Trường học** (góc trên bên phải bản đồ): 6 lớp theo bộ giáo trình *Tiếng Hàn Tổng Hợp dành cho người Việt Nam*: Lớp 1 Sơ cấp 1 (kèm Bài 0 Bảng chữ Hangul) · Lớp 2 Sơ cấp 2 · Lớp 3–4 Trung cấp · Lớp 5–6 Cao cấp. Mỗi lớp 15 bài bám chủ đề + ngữ pháp của sách (giải thích, ví dụ, bài tập do game tự soạn), phần Luyện thêm (phát âm, hội thoại, đọc, nghe, nói qua micro) và bài Kiểm tra cuối quyển. Chọn sai luôn có giải thích. Nội dung từng quyển: `src/data/books/book1.ts` … `book6.ts`; xếp lớp: `src/data/curriculum.ts`.

Tính năng khác: **chuồng trại** (gà/cừu/bò — cho ăn bằng câu đố 3 câu, đúng ≥2 thì ra trứng/len/sữa để bán), **nhiệm vụ hằng ngày** + cấp độ XP, ngày/đêm, âm thanh (tắt ở nút 🔊), **mini-game Đồi Chữ** (chạy nhảy kiểu Mario: đội khối ? → hiện nghĩa tiếng Việt → nhảy chạm đúng chữ Hangul; mất hết tim thì trả lời 1 câu ngữ pháp/từ vựng tiếng Hàn để hồi sinh, tối đa 2 lần — câu ngữ pháp nằm trong `src/data/grammar.ts`), mở **Khu 2** bằng 500 coin ở cổng phía nam.

## Chạy trên máy (VS Code)

```bash
npm install      # lần đầu, hoặc khi package.json thay đổi
npm run dev      # mở http://localhost:5173
```

Điều khiển: phím mũi tên / WASD, joystick (điện thoại), hoặc chạm thẳng vào ô đất / quầy để nhân vật tự đi tới. Đứng cạnh vật thể rồi bấm **nút vàng** hoặc **Space**.

Đồi Chữ: ← → để chạy, **Space** để nhảy (điện thoại có nút ◀ ▶ ⤒).

Muốn test nhanh: sửa `GROW_MS` trong `src/logic/config.ts` để cây chín nhanh hơn.

## Thêm từ vựng Khu 2

Điền các chủ đề vào mảng `topics` trong `src/data/vocab_zone2.json`, cùng định dạng với `vocab_zone1.json` (mỗi từ: `ko`, `rom`, `vi`, `pos`, `ex`, `exVi`, có thể thêm `pron` nếu cách đọc khác chữ viết). Lưu lại là game tự nhận: hạt giống Khu 2 xuất hiện trong Shop và Đồi Mây dùng các từ đó.

## Bật đăng nhập (Supabase)

Chưa làm bước này thì game vẫn chạy ở **chế độ khách** (lưu trên trình duyệt).

1. Vào https://supabase.com → **New project** (region Singapore). Chờ project khởi tạo xong.
2. **SQL Editor → New query**, dán toàn bộ file `supabase/schema.sql`, bấm **Run**.
3. **Authentication → Sign In / Providers → Email**: để bật. Khi đang thử nghiệm, có thể tắt **Confirm email** để đăng ký xong là vào được ngay (gói miễn phí giới hạn số email gửi mỗi giờ).
4. **Project Settings → API**: copy *Project URL* và *anon / publishable key*.
5. Trong VS Code, copy file `.env.example` thành `.env.local` và điền 2 giá trị đó.
6. Tắt `npm run dev` (Ctrl + C) và chạy lại. Màn đăng nhập sẽ hiện ra.

Lần đầu đăng nhập, tiến độ đang chơi ở chế độ khách sẽ được chuyển sang tài khoản.

## Phát hành lên web (Netlify)

1. Đẩy code lên GitHub (VS Code → Source Control → *Publish to GitHub*). File `.env.local` **không** bị đẩy lên (đã có trong `.gitignore`).
2. https://app.netlify.com → **Add new project → Import from GitHub** → chọn repo → thêm biến môi trường `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` → **Deploy**. Mỗi lần *Commit + Sync* trong VS Code, Netlify tự build lại.
3. Copy domain Netlify (vd `vuon-hangul.netlify.app`), vào Supabase **Authentication → URL Configuration**: đặt *Site URL* = domain đó, thêm vào *Redirect URLs*.
4. Mở link trên điện thoại → *Thêm vào Màn hình chính* để cài như app (PWA).

## Cấu trúc thư mục

| Thư mục / file | Vai trò |
| --- | --- |
| `src/data/vocab_zone1.json`, `vocab_zone2.json` | Từ vựng Khu 1 (90 từ) và Khu 2 |
| `src/data/words.ts` | Đọc JSON → danh sách gói/từ |
| `src/logic/config.ts` | Mọi con số cân bằng game (thời gian lớn, giá, thưởng) |
| `src/logic/srs.ts` | Leitner 7 hộp |
| `src/logic/gameState.ts`, `store.ts`, `actions.ts` | Save game, kho trạng thái, hành động (gieo, thu hoạch, mua…) |
| `src/logic/storage.ts` | Lưu trên máy / lưu Supabase |
| `src/game/FarmScene.ts` | Nông trại: bản đồ, ruộng, chuồng trại, cổng khu |
| `src/game/JumpScene.ts`, `levels.ts` | Mini-game Đồi Chữ và thiết kế màn |
| `src/logic/quests.ts`, `sfx.ts` | Nhiệm vụ hằng ngày, âm thanh |
| `src/ui/` | React: HUD, joystick, Shop Hạt, Kho Từ, ôn tập, đăng nhập |
| `supabase/schema.sql` | Bảng `saves` + Row Level Security |
