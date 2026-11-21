import Phaser from "phaser";

// Kênh liên lạc duy nhất giữa Phaser và React.
//   Phaser → React: "focus" (đang đứng cạnh vật gì), "action" (bấm Space/E hoặc chạm vào vật)
export const EventBus = new Phaser.Events.EventEmitter();

export type Focus =
  | { kind: "plot"; id: number }
  | { kind: "shop" }
  | { kind: "storage" }
  | null;

// Vector joystick ảo do React ghi vào, Phaser đọc mỗi khung hình (không cần sự kiện).
export const joystick = { x: 0, y: 0 };
