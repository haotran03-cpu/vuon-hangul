import Phaser from "phaser";

// Kênh liên lạc duy nhất giữa Phaser và React.
//   Phaser → React: "focus" (đang đứng cạnh vật gì), "action" (bấm Space/E hoặc chạm vào vật),
//                   "jump:hud" (tim, coin trong màn nhảy), "jump:end" (kết quả màn nhảy)
//   React → Phaser: "fx:harvest" (hiệu ứng thu hoạch), "fx:float" (chữ nổi tại vật), "jump:start", "jump:quit"
export const EventBus = new Phaser.Events.EventEmitter();

export type Focus =
  | { kind: "plot"; id: number }
  | { kind: "shop" }
  | { kind: "storage" }
  | { kind: "gate"; zone: number }
  | { kind: "jump" }
  | { kind: "ranch" }
  | { kind: "school" }
  | { kind: "animal"; id: string }
  | null;

// Vector joystick ảo do React ghi vào, Phaser đọc mỗi khung hình (không cần sự kiện).
export const joystick = { x: 0, y: 0 };

// Nút cảm ứng của màn nhảy (◀ ▶ ⤒) do React ghi, JumpScene đọc.
export const jumpPad = { left: false, right: false, jump: false };

export type JumpResult = { levelId: string; coins: number; correct: number; asked: number; finished: boolean };

// Màn nhảy có đang chạy thật không (App dùng để tự quay về nông trại nếu màn không mở được).
export const jumpState = { running: false, started: false };
