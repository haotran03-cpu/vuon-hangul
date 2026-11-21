import Phaser from "phaser";

// Toàn bộ hình pixel art được vẽ bằng code → chạy ngay, không cần file ảnh.
// Mỗi "điểm ảnh" của sprite 16×16 được phóng thành ô vuông P×P pixel màn hình.
export const P = 3;
export const TILE = 16 * P; // 48 px

const C: Record<string, number> = {
  k: 0x3b2a1a, // viền
  g: 0x6abe30, G: 0x8fd14f, d: 0x4f9e2c,  // cỏ
  p: 0xdcb984, q: 0xc49a5c,                // đường đất
  s: 0x8a5a33, S: 0x6b4226, l: 0xa0703f,   // đất ruộng
  w: 0xc08a50, W: 0x7d5230,                // gỗ
  r: 0xe04848, R: 0xa83232, x: 0xfff6e8,   // đỏ, trắng
  o: 0xf08a24, O: 0xc4651a, y: 0xf4d03f, Y: 0xc9a227,
  e: 0x46b346, E: 0x2a7d2a,                // lá
  f: 0xf5c9a0, h: 0x6b3e1f, b: 0x3d7bd9, B: 0x2a5aa8, n: 0x3a3a5a,
  c: 0xfff3d6, u: 0xa5d8ff, m: 0xf7a1c4, v: 0x9b6bd6,
};

// Vẽ sprite từ "bản đồ ký tự": mỗi ký tự là 1 điểm ảnh, '.' là trong suốt.
function fromMap(scene: Phaser.Scene, key: string, rows: string[], swap: Record<string, string> = {}) {
  const w = Math.max(...rows.map(r => r.length));
  const g = scene.make.graphics({}, false);
  rows.forEach((row, y) => {
    [...row.padEnd(w, ".")].forEach((ch0, x) => {
      const ch = swap[ch0] ?? ch0;
      if (ch === ".") return;
      g.fillStyle(C[ch] ?? 0xff00ff).fillRect(x * P, y * P, P, P);
    });
  });
  g.generateTexture(key, w * P, rows.length * P);
  g.destroy();
}

// Vẽ bằng hàm: rect(x, y, w, h, màu) tính theo đơn vị điểm ảnh.
function draw(scene: Phaser.Scene, key: string, w: number, h: number, paint: (rect: (x: number, y: number, w: number, h: number, c: string) => void) => void) {
  const g = scene.make.graphics({}, false);
  paint((x, y, rw, rh, c) => g.fillStyle(C[c]).fillRect(x * P, y * P, rw * P, rh * P));
  g.generateTexture(key, w * P, h * P);
  g.destroy();
}

// Bộ sinh số ngẫu nhiên có hạt giống → lần nào vẽ cũng ra cùng một hình.
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

const PLAYER = [
  "................",
  ".....hhhhhh.....",
  "....hhhhhhhh....",
  "....hhffffhh....",
  "....hffffffh....",
  "....fkffffkf....",
  "....ffffffff....",
  ".....ffmmff.....",
  ".....bbbbbb.....",
  "....bbbbbbbb....",
  "...fbbbbbbbbf...",
  "...fbbBBBBbbf...",
  "....nnnnnnnn....",
  "....nnn..nnn....",
  "....nnn..nnn....",
  "....kkk..kkk....",
];
const PLAYER_STEP = [
  ...PLAYER.slice(0, 13),
  "....nnn...nn....",
  "...nnn....nn....",
  "...kkk....kk....",
];

const SOIL = [
  ".kkkkkkkkkkkkkk.",
  "kssssssssssssssk",
  "ksllllllllllllsk",
  "kssssssssssssssk",
  "kSSSSSSSSSSSSSSk",
  "kssssssssssssssk",
  "ksllllllllllllsk",
  "kssssssssssssssk",
  "kSSSSSSSSSSSSSSk",
  "kssssssssssssssk",
  "ksllllllllllllsk",
  "kssssssssssssssk",
  "kSSSSSSSSSSSSSSk",
  "kssssssssssssssk",
  "kssssssssssssssk",
  ".kkkkkkkkkkkkkk.",
];

const SEED = [
  "", "", "", "", "", "", "", "", "",
  "......W....W....",
  "................",
  "........W.......",
  "....W.......W...",
  "......W.........",
];
const SPROUT = [
  "", "", "", "", "", "", "", "",
  "................",
  ".......e.e......",
  "......eEeEe.....",
  ".......eEe......",
  "........E.......",
  "........E.......",
];
const YOUNG = [
  "", "", "", "",
  "......e..e......",
  ".....eee.eee....",
  "....eeEeeEeee...",
  ".....eeEEEee....",
  "...ee.eEEe.ee...",
  "..eEee.EE.eeEe..",
  "...eee.EE.eee...",
  "........E.......",
  "........E.......",
  "........E.......",
];
const CARROT = [
  "", "",
  ".....e..e..e....",
  ".....ee.e.ee....",
  "......eeEee.....",
  ".......eEe......",
  "......oooo......",
  ".....oooooo.....",
  ".....ooOooo.....",
  ".....oooooo.....",
  "......oOoo......",
  "......oooo......",
  ".......oo.......",
  ".......o........",
];
const STRAWBERRY = [
  "", "", "",
  "......e.e.e.....",
  ".....eeeEeee....",
  "....rrrrrrrr....",
  "...rryrrrryrr...",
  "...rrrrrryrrr...",
  "...ryrrrrrrrr...",
  "....rrrryrrr....",
  "....rrrrrrrr....",
  ".....rryrrr.....",
  "......rrrr......",
  ".......rr.......",
];
const CORN = [
  "",
  ".......e........",
  "......eYe.......",
  "......yYy.......",
  ".....yyYyy......",
  ".....yYyYy......",
  ".....yyYyy......",
  ".....yYyYy......",
  "....eyyYyye.....",
  "....eyYyYye.....",
  "...ee.yyy.ee....",
  "..ee...E...ee...",
  ".......E........",
  ".......E........",
];

export function makeTextures(scene: Phaser.Scene) {
  // Cỏ: 3 biến thể để mặt đất không lặp lại đơn điệu.
  for (let v = 0; v < 3; v++) {
    const rand = rng(17 + v * 101);
    draw(scene, `grass${v}`, 16, 16, rect => {
      rect(0, 0, 16, 16, "g");
      for (let i = 0; i < 7; i++) rect(Math.floor(rand() * 15), Math.floor(rand() * 15), 1, 2, rand() > 0.5 ? "G" : "d");
    });
  }
  const pr = rng(7);
  draw(scene, "path", 16, 16, rect => {
    rect(0, 0, 16, 16, "p");
    for (let i = 0; i < 6; i++) rect(Math.floor(pr() * 15), Math.floor(pr() * 15), 2, 1, "q");
  });

  fromMap(scene, "player0", PLAYER);
  fromMap(scene, "player1", PLAYER_STEP);
  fromMap(scene, "npc", PLAYER, { h: "y", b: "e", B: "E", n: "W" });

  fromMap(scene, "soil", SOIL);
  fromMap(scene, "crop-seed", SEED.map(r => r || "................"));
  fromMap(scene, "crop-sprout", SPROUT.map(r => r || "................"));
  fromMap(scene, "crop-young", YOUNG.map(r => r || "................"));
  fromMap(scene, "crop-ready-1", CARROT.map(r => r || "................"));
  fromMap(scene, "crop-ready-2", STRAWBERRY.map(r => r || "................"));
  fromMap(scene, "crop-ready-3", CORN.map(r => r || "................"));

  // Hàng rào ngang.
  draw(scene, "fence", 16, 16, rect => {
    rect(1, 4, 3, 11, "k"); rect(2, 5, 1, 9, "w");
    rect(12, 4, 3, 11, "k"); rect(13, 5, 1, 9, "w");
    rect(0, 6, 16, 3, "k"); rect(0, 7, 16, 1, "w");
    rect(0, 10, 16, 3, "k"); rect(0, 11, 16, 1, "w");
  });

  // Cây xanh.
  draw(scene, "tree", 24, 28, rect => {
    rect(10, 18, 4, 9, "k"); rect(11, 18, 2, 9, "W");
    rect(3, 3, 18, 16, "k");
    rect(4, 4, 16, 14, "E");
    rect(5, 5, 12, 9, "e");
    rect(7, 6, 4, 3, "G");
  });

  // Hoa trang trí.
  draw(scene, "flowers", 16, 16, rect => {
    [[3, 4, "m"], [10, 2, "y"], [6, 10, "x"], [12, 11, "m"]].forEach(([x, y, c]) => {
      rect(x as number, y as number, 2, 2, c as string);
      rect((x as number) + 0.5, (y as number) + 2, 1, 2, "E");
    });
  });

  // Nhà Kho Từ: mái đỏ, tường kem, cửa gỗ.
  draw(scene, "house", 32, 32, rect => {
    for (let i = 0; i < 12; i++) {
      rect(14 - i, i, 2 * i + 4, 1, "k");
      if (i > 0) rect(15 - i, i, 2 * i + 2, 1, i % 3 === 0 ? "R" : "r");
    }
    rect(2, 11, 28, 2, "k");
    rect(5, 13, 22, 18, "k");
    rect(6, 13, 20, 17, "c");
    rect(13, 20, 6, 11, "k"); rect(14, 21, 4, 10, "w"); rect(17, 26, 1, 1, "y");
    rect(8, 16, 4, 4, "k"); rect(9, 17, 2, 2, "u");
    rect(20, 16, 4, 4, "k"); rect(21, 17, 2, 2, "u");
  });

  // Quầy Shop Hạt: mái sọc đỏ trắng, quầy gỗ bày nông sản.
  draw(scene, "stall", 32, 22, rect => {
    rect(1, 0, 30, 6, "k");
    for (let x = 2; x < 30; x += 4) { rect(x, 1, 2, 4, "r"); rect(x + 2, 1, 2, 4, "x"); }
    rect(3, 6, 2, 8, "W"); rect(27, 6, 2, 8, "W");
    rect(0, 13, 32, 9, "k");
    rect(1, 14, 30, 7, "w");
    rect(1, 17, 30, 1, "W");
    [[4, "o"], [9, "y"], [14, "r"], [19, "e"], [24, "v"]].forEach(([x, c]) => rect(x as number, 15, 3, 2, c as string));
  });
}
