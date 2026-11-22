// Bản đồ các màn nhảy ở Đồi Chữ. Đơn vị: pixel trong khung cao 720.
// Mặt đất có đỉnh ở y = GROUND_Y; khoảng trống giữa các đoạn đất là hố, rơi xuống mất 1 tim.

export const LEVEL_H = 720;
export const GROUND_Y = 620;

export type Level = {
  id: string;
  name: string;
  zone: number;                       // dùng từ vựng của khu này; mở khi khu này mở
  width: number;
  ground: [number, number][];         // các đoạn đất [x bắt đầu, x kết thúc]
  platforms: { x: number; y: number; n: number }[]; // n khối gạch nằm ngang
  blocks: { x: number; y: number }[]; // khối ? (đội từ dưới lên để hiện câu hỏi)
  coins: { x: number; y: number }[];
  flagX: number;
};

// Tạo một hàng coin: n đồng, cách nhau gap px, có thể cong lên như cầu vồng.
const row = (x: number, y: number, n: number, gap = 54, arc = 0) =>
  Array.from({ length: n }, (_, i) => ({ x: x + i * gap, y: y - Math.sin((i / Math.max(1, n - 1)) * Math.PI) * arc }));

export const LEVELS: Level[] = [
  {
    id: "hill-1",
    name: "Đồi Sơ cấp",
    zone: 1,
    width: 4300,
    ground: [[0, 1450], [1620, 2650], [2820, 4300]],
    platforms: [{ x: 880, y: 470, n: 3 }, { x: 1960, y: 455, n: 2 }, { x: 2260, y: 350, n: 3 }, { x: 3350, y: 460, n: 3 }],
    blocks: [{ x: 560, y: 450 }, { x: 1250, y: 450 }, { x: 2540, y: 450 }, { x: 3050, y: 450 }, { x: 3700, y: 450 }],
    coins: [
      ...row(250, 560, 7), ...row(880, 410, 3, 56), ...row(1450, 560, 4, 50, 120),
      ...row(2260, 290, 3, 56), ...row(2650, 560, 4, 50, 120), ...row(3350, 400, 3, 56), ...row(3850, 560, 5),
    ],
    flagX: 4150,
  },
  {
    id: "hill-2",
    name: "Đồi Mây",
    zone: 2,
    width: 5400,
    ground: [[0, 1100], [1300, 1900], [2120, 2600], [2850, 3500], [3740, 4200], [4420, 5400]],
    platforms: [
      { x: 700, y: 450, n: 2 }, { x: 1150, y: 430, n: 2 }, { x: 1950, y: 420, n: 2 }, { x: 2300, y: 330, n: 3 },
      { x: 2640, y: 440, n: 2 }, { x: 3200, y: 340, n: 3 }, { x: 3550, y: 430, n: 2 }, { x: 4250, y: 420, n: 2 }, { x: 4700, y: 330, n: 3 },
    ],
    blocks: [
      { x: 450, y: 450 }, { x: 1550, y: 450 }, { x: 2380, y: 180 }, { x: 3000, y: 450 },
      { x: 3280, y: 190 }, { x: 3950, y: 450 }, { x: 4780, y: 180 },
    ],
    coins: [
      ...row(200, 560, 5), ...row(1100, 520, 4, 50, 130), ...row(1950, 360, 2, 56), ...row(2300, 270, 3, 56),
      ...row(2600, 520, 5, 50, 140), ...row(3200, 280, 3, 56), ...row(3500, 520, 5, 50, 140),
      ...row(4200, 520, 5, 50, 140), ...row(4700, 270, 3, 56), ...row(5000, 560, 4),
    ],
    flagX: 5250,
  },
];

export const getLevel = (id: string) => LEVELS.find(l => l.id === id) ?? LEVELS[0];
