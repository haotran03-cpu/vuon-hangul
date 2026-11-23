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
  requires?: string;                  // phải về đích màn này trước mới mở
  // ---- Bẫy ----
  spikes?: { x: number; n: number }[];                                   // n chông gai nằm trên mặt đất từ x
  enemies?: { kind: "slime" | "bee"; x: number; range: number; y?: number }[]; // quái đi tuần trong [x, x + range]
  movers?: { x: number; y: number; n: number; dx: number; speed: number }[];   // bục gỗ trôi qua lại dx px
};

export const SPIKE_W = 30;

// Tạo một hàng coin: n đồng, cách nhau gap px, có thể cong lên như cầu vồng.
const row = (x: number, y: number, n: number, gap = 54, arc = 0) =>
  Array.from({ length: n }, (_, i) => ({ x: x + i * gap, y: y - Math.sin((i / Math.max(1, n - 1)) * Math.PI) * arc }));

export const LEVELS: Level[] = [
  // ===== Khu 1 =====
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
    enemies: [{ kind: "slime", x: 3900, range: 220 }],            // 1 con để làm quen: nhảy lên đầu là hạ
    flagX: 4150,
  },
  {
    id: "hill-1b",
    name: "Rừng Nấm",
    zone: 1,
    requires: "hill-1",
    width: 4800,
    ground: [[0, 1300], [1480, 2500], [2700, 3000], [3420, 4800]],
    platforms: [{ x: 1000, y: 460, n: 2 }, { x: 1840, y: 440, n: 4 }, { x: 2250, y: 350, n: 2 }, { x: 3900, y: 430, n: 3 }],
    blocks: [{ x: 450, y: 450 }, { x: 1250, y: 450 }, { x: 2400, y: 450 }, { x: 3560, y: 450 }, { x: 4400, y: 450 }],
    coins: [
      ...row(200, 560, 4), ...row(1000, 400, 2, 56), ...row(1300, 540, 4, 50, 110), ...row(1840, 380, 4, 54),
      ...row(2250, 290, 2, 56), ...row(3060, 480, 4, 54), ...row(3900, 370, 3, 56), ...row(4450, 560, 4),
    ],
    spikes: [{ x: 700, n: 3 }, { x: 1900, n: 4 }, { x: 3700, n: 3 }],
    enemies: [{ kind: "slime", x: 1000, range: 200 }, { kind: "slime", x: 2250, range: 180 }, { kind: "slime", x: 4100, range: 220 }],
    movers: [{ x: 3030, y: 540, n: 3, dx: 230, speed: 90 }],       // bục gỗ qua hố rộng
    flagX: 4650,
  },
  {
    id: "hill-1c",
    name: "Hang Gai",
    zone: 1,
    requires: "hill-1b",
    width: 5200,
    ground: [[0, 900], [1100, 1700], [2150, 2500], [2950, 3800], [4000, 5200]],
    platforms: [{ x: 3150, y: 450, n: 4 }, { x: 4450, y: 440, n: 3 }],
    blocks: [{ x: 300, y: 450 }, { x: 1580, y: 450 }, { x: 2320, y: 450 }, { x: 3700, y: 450 }, { x: 4250, y: 450 }],
    coins: [
      ...row(150, 560, 3), ...row(880, 520, 4, 50, 120), ...row(1750, 440, 4, 80), ...row(2550, 420, 4, 80),
      ...row(3150, 390, 4, 54), ...row(3780, 520, 4, 50, 120), ...row(4450, 380, 3, 56), ...row(4800, 560, 4),
    ],
    spikes: [{ x: 500, n: 3 }, { x: 1300, n: 5 }, { x: 3200, n: 4 }, { x: 3480, n: 3 }, { x: 4500, n: 4 }],
    enemies: [
      { kind: "slime", x: 640, range: 200 }, { kind: "slime", x: 1470, range: 150 }, { kind: "bee", x: 2180, y: 470, range: 250 },
      { kind: "slime", x: 2980, range: 170 }, { kind: "bee", x: 4050, y: 480, range: 300 }, { kind: "slime", x: 4680, range: 300 },
    ],
    movers: [{ x: 1730, y: 520, n: 2, dx: 300, speed: 110 }, { x: 2530, y: 500, n: 2, dx: 300, speed: 125 }],
    flagX: 5050,
  },
  // ===== Khu 2 =====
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
    spikes: [{ x: 2450, n: 3 }],
    enemies: [{ kind: "bee", x: 1400, y: 470, range: 300 }, { kind: "slime", x: 3150, range: 200 }, { kind: "bee", x: 4500, y: 460, range: 300 }],
    flagX: 5250,
  },
  {
    id: "hill-2b",
    name: "Núi Bão",
    zone: 2,
    requires: "hill-2",
    width: 5600,
    ground: [[0, 1000], [1250, 1900], [2400, 2900], [3350, 4200], [4600, 5600]],
    platforms: [
      { x: 600, y: 440, n: 2 }, { x: 1500, y: 340, n: 3 }, { x: 2600, y: 420, n: 2 }, { x: 3600, y: 330, n: 3 },
      { x: 3950, y: 450, n: 2 }, { x: 4900, y: 400, n: 3 },
    ],
    blocks: [{ x: 250, y: 450 }, { x: 1780, y: 450 }, { x: 2500, y: 450 }, { x: 3420, y: 450 }, { x: 5250, y: 450 }],
    coins: [
      ...row(120, 560, 3), ...row(1000, 520, 4, 60, 130), ...row(1500, 280, 3, 56), ...row(1960, 440, 4, 80),
      ...row(2960, 420, 4, 80), ...row(3600, 270, 3, 56), ...row(4260, 400, 3, 80), ...row(4900, 340, 3, 56),
    ],
    spikes: [{ x: 800, n: 3 }, { x: 1350, n: 3 }, { x: 2700, n: 4 }, { x: 3700, n: 3 }, { x: 5000, n: 5 }],
    enemies: [
      { kind: "bee", x: 350, y: 470, range: 200 }, { kind: "slime", x: 1550, range: 200 }, { kind: "bee", x: 2450, y: 480, range: 200 },
      { kind: "slime", x: 3850, range: 250 }, { kind: "bee", x: 4700, y: 460, range: 250 }, { kind: "slime", x: 5260, range: 120 },
    ],
    movers: [
      { x: 1930, y: 520, n: 2, dx: 330, speed: 120 }, { x: 2930, y: 500, n: 2, dx: 280, speed: 135 },
      { x: 4230, y: 480, n: 2, dx: 230, speed: 145 },
    ],
    flagX: 5450,
  },
];

export const getLevel = (id: string) => LEVELS.find(l => l.id === id) ?? LEVELS[0];
