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
  a: 0x5e3489,                             // tím đậm (cà tím)
  i: 0xd2a96e, j: 0x9c7442,                // khoai tây
  t: 0xf4f1e8, T: 0xd3cbb8,                // lông cừu
  K: 0x262626,                             // đen (mặt cừu, đốm bò)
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


const TOMATO = [
  "", "",
  ".......e........",
  "......eEe.......",
  ".....e.E.e......",
  "....rrrErrr.....",
  "...rrxrrrrrr....",
  "...rxrrrrrrr....",
  "...rrrrrrrrr....",
  "...rrrrrrrrR....",
  "....rrrrrrR.....",
  ".....RRRRR......",
];
const CABBAGE = [
  "", "", "",
  ".....eeeeee.....",
  "...eeGGeeGGee...",
  "..eGGeeGGeeGGe..",
  "..eGeGGGGGGeGe..",
  "..eGeGEEEEGeGe..",
  "..eGeGEGGEGeGe..",
  "..eeGeGGGGeGee..",
  "...eeGeeeeGee...",
  "....eeeeeeee....",
  ".....EEEEEE.....",
];
const PUMPKIN = [
  "", "", "",
  ".......EE.......",
  "......E..e......",
  "...oOoooooOo....",
  "..oooOoooOooo...",
  ".oooOooooOoooo..",
  ".oooOooooOoooo..",
  ".oooOooooOoooo..",
  "..oooOoooOooo...",
  "...OOOOOOOOO....",
];
const EGGPLANT = [
  "", "",
  "......eEe.......",
  ".....eEEEe......",
  "......vvv.......",
  ".....vvvvv......",
  "....vvvvvvv.....",
  "....vvavvvv.....",
  "....vvvvvva.....",
  "....avvvvva.....",
  ".....avvvva.....",
  "......aaaa......",
];
const POTATO = [
  "", "", "",
  "....e..e..e.....",
  "...eEe.eEe.eE...",
  "....E...E..E....",
  "..iiii....iii...",
  ".iijiii..iijii..",
  ".iiiiji..iiiii..",
  ".iiiiii...iii...",
  "..iiii..........",
];
const SUNFLOWER = [
  "......yyy.......",
  "....yyyyyyy.....",
  "...yyhhhhhyy....",
  "...yyhhhhhyy....",
  "...yyhhhhhyy....",
  "....yyyyyyy.....",
  "......yyy.......",
  ".......E........",
  "....ee.E........",
  "...eEeeE.ee.....",
  ".......EeEe.....",
  ".......E........",
  ".......E........",
];

// Vật nuôi (nhìn ngang, quay mặt sang phải).
const CHICKEN = [
  "", "",
  "........rr......",
  ".......rxxx.....",
  ".......xxKxo....",
  ".......xxxxoo...",
  "........xxx.....",
  "..xx...xxxxx....",
  "..xxxxxxxxxxx...",
  "..xxxxxxxTxxx...",
  "...xxxxxTTxxx...",
  "...xxxxxxxxx....",
  "....xxxxxxx.....",
  "......o..o......",
  "......o..o......",
  ".....oo.oo......",
];
const SHEEP = [
  "", "", "", "",
  "..tttttttttt....",
  ".ttttTtttttKK...",
  ".ttttttttttKxK..",
  ".tttTtttttKKKK..",
  ".tttttttTttKK...",
  ".tTttttttttt....",
  "..tttttttttt....",
  "...K..K..K..K...",
  "...K..K..K..K...",
];
const COW = [
  "", "", "",
  "...........x..x.",
  "...........xxxx.",
  "..xxxxxxxxxxKxK.",
  ".xKKxxxxKKxxxxx.",
  ".xKKKxxxKKKxmmm.",
  ".xxKxxxxxKxxmKm.",
  ".xxxxxxxxxxxmmm.",
  ".xxxxKKxxxxxx...",
  "..xxxKKxxxxx....",
  "...mm...........",
  "...K.K....K.K...",
  "...K.K....K.K...",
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
  // Cây chín: mỗi loại cây một hình, tên texture = "crop-" + id trong CROPS (config.ts).
  const ripe: Record<string, string[]> = {
    carrot: CARROT, strawberry: STRAWBERRY, corn: CORN, tomato: TOMATO, cabbage: CABBAGE,
    pumpkin: PUMPKIN, eggplant: EGGPLANT, potato: POTATO, sunflower: SUNFLOWER,
  };
  for (const [id, rows] of Object.entries(ripe)) fromMap(scene, `crop-${id}`, rows.map(r => r || "................"));

  // Vật nuôi + chủ chuồng trại (áo đỏ, quần jean).
  fromMap(scene, "animal-chicken", CHICKEN.map(r => r || "................"));
  fromMap(scene, "animal-sheep", SHEEP.map(r => r || "................"));
  fromMap(scene, "animal-cow", COW.map(r => r || "................"));
  fromMap(scene, "rancher", PLAYER, { h: "k", b: "r", B: "R", n: "b" });

  // Chuồng (nhà kho đỏ nhỏ có cửa chữ X).
  draw(scene, "barn", 30, 26, rect => {
    for (let i = 0; i < 8; i++) { rect(11 - i, i, 8 + 2 * i, 1, "k"); if (i > 0) rect(12 - i, i, 6 + 2 * i, 1, "R"); }
    rect(1, 8, 28, 18, "k"); rect(2, 8, 26, 17, "r");
    rect(10, 13, 10, 12, "k"); rect(11, 14, 8, 11, "x");
    for (let d = 0; d < 8; d++) { rect(11 + d, 14 + d * 1.3, 1, 1.3, "R"); rect(18 - d, 14 + d * 1.3, 1, 1.3, "R"); }
    rect(4, 11, 4, 4, "k"); rect(5, 12, 2, 2, "y");
    rect(22, 11, 4, 4, "k"); rect(23, 12, 2, 2, "y");
  });
  // Máng cỏ.
  draw(scene, "trough", 16, 8, rect => {
    rect(0, 2, 16, 6, "k"); rect(1, 3, 14, 4, "w"); rect(1, 2, 14, 2, "y"); rect(3, 1, 2, 2, "y"); rect(9, 1, 3, 2, "Y");
  });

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

  // Trường học: mái xanh dương, tháp chuông có cờ, đồng hồ, bảng tên, cửa đôi và 4 cửa sổ.
  draw(scene, "school", 40, 36, rect => {
    rect(18, 0, 1, 6, "k"); rect(19, 0, 5, 3, "r");                // cờ
    rect(15, 5, 10, 8, "k"); rect(16, 6, 8, 7, "c");               // tháp chuông
    rect(18, 7, 4, 4, "k"); rect(19, 8, 2, 2, "y");                // chuông
    for (let i = 0; i < 8; i++) {                                   // mái
      rect(12 - i, 12 + i, 16 + 2 * i, 1, "k");
      if (i > 0) rect(13 - i, 12 + i, 14 + 2 * i, 1, i % 3 === 0 ? "B" : "b");
    }
    rect(2, 19, 36, 2, "k");
    rect(3, 21, 34, 15, "k"); rect(4, 21, 32, 14, "c");           // tường
    rect(14, 22, 12, 4, "k"); rect(15, 23, 10, 2, "y");            // bảng tên
    rect(17, 27, 6, 9, "k"); rect(18, 28, 2, 8, "w"); rect(20, 28, 2, 8, "w"); // cửa đôi
    for (const x of [6, 10, 27, 31]) { rect(x, 24, 4, 5, "k"); rect(x + 1, 25, 2, 3, "u"); }
    rect(3, 35, 34, 1, "W");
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

  // Cổng gỗ giữa hai khu (đóng).
  draw(scene, "gate", 32, 16, rect => {
    rect(0, 2, 3, 14, "k"); rect(1, 3, 1, 12, "W");
    rect(29, 2, 3, 14, "k"); rect(30, 3, 1, 12, "W");
    rect(3, 4, 26, 10, "k");
    for (let x = 4; x < 28; x += 4) rect(x, 5, 3, 8, "w");
    rect(3, 8, 26, 1, "W");
    rect(14, 7, 4, 3, "y"); rect(15, 8, 2, 1, "Y"); // ổ khóa
  });

  // Đồi Chữ: quả đồi xanh có cờ và tảng đá khắc chữ 한.
  draw(scene, "jumphill", 40, 30, rect => {
    for (let i = 0; i < 14; i++) rect(14 - i, 10 + i, 12 + 2 * i, 1, i === 0 ? "k" : i % 4 === 0 ? "d" : "G");
    rect(0, 24, 40, 6, "k"); rect(1, 24, 38, 5, "g");
    rect(19, 0, 1, 11, "k");                  // cột cờ
    rect(20, 1, 7, 4, "r"); rect(20, 4, 5, 1, "R");
    rect(6, 18, 9, 8, "k"); rect(7, 19, 7, 6, "c"); // tảng đá
    rect(8, 20, 1, 3, "k"); rect(9, 21, 2, 1, "k"); rect(12, 20, 1, 4, "k"); // nét chữ 한 đơn giản
    [[26, 18, "y"], [31, 21, "m"], [24, 22, "x"]].forEach(([x, y, c]) => rect(x as number, y as number, 2, 2, c as string));
  });

  // Bướm (2 khung: cánh mở / khép) và hạt hiệu ứng.
  draw(scene, "bfly0", 8, 6, rect => { rect(0, 0, 3, 4, "m"); rect(5, 0, 3, 4, "m"); rect(3, 1, 2, 5, "k"); });
  draw(scene, "bfly1", 8, 6, rect => { rect(1, 1, 2, 3, "m"); rect(5, 1, 2, 3, "m"); rect(3, 1, 2, 5, "k"); });
  draw(scene, "spark", 3, 3, rect => { rect(1, 0, 1, 3, "y"); rect(0, 1, 3, 1, "y"); });
  draw(scene, "leaf", 3, 3, rect => { rect(0, 1, 2, 2, "e"); rect(1, 0, 2, 2, "G"); });
}
