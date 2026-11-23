// Tất cả con số cân bằng game nằm ở đây, sửa một chỗ là đổi cả game.

export const MINUTE = 60_000;
export const DAY = 86_400_000;

// ---------- Trồng trọt ----------
// Thời gian cây lớn theo độ khó (★) của gói hạt.
export const GROW_MS: Record<1 | 2 | 3, number> = { 1: 30_000, 2: 60_000, 3: 90_000 };
// Mỗi lần thu hoạch mở tối đa ngần này từ mới của gói.
export const HARVEST_WORDS = 3;
export const SEED_PRICE: Record<1 | 2 | 3, number> = { 1: 20, 2: 35, 3: 50 };
export const HARVEST_COINS: Record<1 | 2 | 3, number> = { 1: 10, 2: 15, 3: 20 };

// Mỗi gói từ là một loại cây riêng (xoay vòng theo thứ tự gói).
export const CROPS = [
  { id: "carrot", name: "Cà rốt", emoji: "🥕" },
  { id: "strawberry", name: "Dâu tây", emoji: "🍓" },
  { id: "corn", name: "Ngô", emoji: "🌽" },
  { id: "tomato", name: "Cà chua", emoji: "🍅" },
  { id: "cabbage", name: "Bắp cải", emoji: "🥬" },
  { id: "pumpkin", name: "Bí ngô", emoji: "🎃" },
  { id: "eggplant", name: "Cà tím", emoji: "🍆" },
  { id: "potato", name: "Khoai tây", emoji: "🥔" },
  { id: "sunflower", name: "Hướng dương", emoji: "🌻" },
] as const;
export type CropKind = (typeof CROPS)[number];

// ---------- Ôn tập ----------
export const REVIEW_COINS = 5;

// ---------- Ruộng & khu vực ----------
export const PLOT_ROWS = 3;
export const PLOT_COLS = 4;
export const START_PLOTS = 4;
export const plotPrice = (ownedCount: number) => 150 * (ownedCount - START_PLOTS + 1);
export const PLOTS_PER_ZONE = PLOT_ROWS * PLOT_COLS;
export const ZONE_PRICE: Record<number, number> = { 2: 500 };
export const MAX_ZONE = 2;

// ---------- Chăn nuôi ----------
// Cho ăn = trả lời FEED_QUESTIONS câu ôn từ, đúng ít nhất FEED_PASS câu thì con vật no.
export const FEED_QUESTIONS = 3;
export const FEED_PASS = 2;
export const PEN_CAPACITY = 6;
export const ANIMALS = {
  chicken: { name: "Gà", emoji: "🐔", price: 80, product: "egg", produceMs: 2 * MINUTE },
  sheep: { name: "Cừu", emoji: "🐑", price: 180, product: "wool", produceMs: 3 * MINUTE },
  cow: { name: "Bò", emoji: "🐄", price: 250, product: "milk", produceMs: 4 * MINUTE },
} as const;
export type AnimalType = keyof typeof ANIMALS;
export const PRODUCTS = {
  egg: { name: "Trứng", emoji: "🥚", sell: 15 },
  wool: { name: "Len", emoji: "🧶", sell: 30 },
  milk: { name: "Sữa", emoji: "🥛", sell: 40 },
} as const;
export type ProductType = keyof typeof PRODUCTS;

// ---------- Cấp độ ----------
export const XP = { review: 5, product: 10, jumpCorrect: 5, quest: 20, lessonPass: 30, practice: 2 } as const;
// Trường học: mỗi câu đúng +2 coin; lần đầu qua bài (≥ 80%) thưởng thêm 30 coin.
export const LESSON_CORRECT_COINS = 2;
export const LESSON_FIRST_PASS_COINS = 30;
// Cấp n cần tổng XP = 50·n·(n−1): cấp 2 = 100, cấp 3 = 300, cấp 4 = 600…
export const xpForLevel = (level: number) => 50 * level * (level - 1);
export function levelFromXp(xp: number) {
  let lv = 1;
  while (xp >= xpForLevel(lv + 1)) lv++;
  return lv;
}

// ---------- Vốn khởi đầu ----------
export const START_COINS = 100;
export const START_SEEDS: Record<string, number> = { "T1-P1": 3 };

// ---------- Leitner 7 hộp ----------
// Số ngày chờ trước lần ôn kế tiếp khi từ VÀO hộp đó. Hộp 1 = vừa học / vừa quên → ôn ngay.
export const BOX_DAYS = [0, 0, 1, 2, 4, 7, 15, 30] as const; // index 1..7
export const MAX_BOX = 7;
export const WRONG_RETRY_MS = 10 * MINUTE;

// ---------- Màn nhảy "Đồi Chữ" ----------
export const JUMP_HEARTS = 3;
export const JUMP_COIN_VALUE = 1;
export const JUMP_CORRECT_COINS = 10;
export const JUMP_FINISH_BONUS = 20;
export const JUMP_MAX_REVIVES = 2;     // số lần được trả lời câu hỏi để hồi sinh mỗi lượt chơi
export const REVIVE_SECONDS = 20;      // thời gian trả lời câu hồi sinh
