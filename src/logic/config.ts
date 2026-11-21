// Tất cả con số cân bằng game nằm ở đây, sửa một chỗ là đổi cả game.

export const MINUTE = 60_000;
export const DAY = 86_400_000;

// Thời gian cây lớn theo tier của gói hạt (thời gian thật).
export const GROW_MS: Record<1 | 2 | 3, number> = { 1: 1 * MINUTE, 2: 3 * MINUTE, 3: 5 * MINUTE };

// Giá một túi hạt và tiền thưởng khi thu hoạch, theo tier.
export const SEED_PRICE: Record<1 | 2 | 3, number> = { 1: 20, 2: 40, 3: 60 };
export const HARVEST_COINS: Record<1 | 2 | 3, number> = { 1: 10, 2: 15, 3: 20 };

// Thưởng mỗi câu ôn đúng.
export const REVIEW_COINS = 5;

// Ruộng 3 hàng × 4 cột; 4 ô đầu có sẵn, các ô sau phải mua.
export const PLOT_ROWS = 3;
export const PLOT_COLS = 4;
export const START_PLOTS = 4;
export const plotPrice = (ownedCount: number) => 150 * (ownedCount - START_PLOTS + 1);

// Vốn khởi đầu.
export const START_COINS = 100;
export const START_SEEDS: Record<string, number> = { "T1-P1": 3 };

// Leitner 7 hộp: số ngày chờ trước lần ôn kế tiếp khi từ VÀO hộp đó.
// Hộp 1 = vừa học / vừa quên → ôn ngay.
export const BOX_DAYS = [0, 0, 1, 2, 4, 7, 15, 30] as const; // index 1..7
export const MAX_BOX = 7;
export const WRONG_RETRY_MS = 10 * MINUTE;
