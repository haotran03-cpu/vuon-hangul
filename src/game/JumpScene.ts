import Phaser from "phaser";
import { ALL_WORDS, getWord, PACKS, type Word } from "../data/words";
import { JUMP_COIN_VALUE, JUMP_CORRECT_COINS, JUMP_FINISH_BONUS, JUMP_HEARTS, JUMP_MAX_REVIVES } from "../logic/config";
import { isUnlocked } from "../logic/plotStage";
import { play } from "../logic/sfx";
import { speakKorean } from "../logic/speak";
import { getState } from "../logic/store";
import { EventBus, jumpState, jumpPad, type JumpResult } from "./EventBus";
import { getLevel, GROUND_Y, LEVEL_H, type Level } from "./levels";

const GRAVITY = 1500;
const RUN = 290;
const JUMP_V = 830;   // cao tối đa ≈ JUMP_V² / (2·GRAVITY) ≈ 230 px
const BRICK = 56;
const KO_FONT = "'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif";
const UI_FONT = "system-ui,'Segoe UI',sans-serif";

// Độ cao chữ lựa chọn: cao hơn đầu nhân vật khi đứng, thấp hơn đỉnh cú nhảy.
const OPTION_Y = GROUND_Y - 165;

type Option = { box: Phaser.GameObjects.Container; word: Word; correct: boolean };

export class JumpScene extends Phaser.Scene {
  private level!: Level;
  private player!: Phaser.Physics.Arcade.Sprite;
  private keys!: Record<"left" | "right" | "up" | "a" | "d" | "w" | "space", Phaser.Input.Keyboard.Key>;
  private solids!: Phaser.Physics.Arcade.StaticGroup;
  private blocks!: Phaser.Physics.Arcade.StaticGroup;
  private pool: Word[] = [];
  private options: Option[] = [];
  private question: Phaser.GameObjects.Container | null = null;
  private hearts = JUMP_HEARTS;
  private coins = 0;
  private correct = 0;
  private asked = 0;
  private lastSafeX = 120;
  private coyote = 0;
  private jumpBuffer = 0;
  private invulnerable = 0;
  private ended = false;
  private reviving = false;   // đang dừng màn chờ trả lời câu hồi sinh
  private padWasDown = false; // nút ⤒ cảm ứng ở khung hình trước (để bắt lúc vừa nhấn)
  private deaths = 0;
  private coinGroup!: Phaser.Physics.Arcade.Group;
  private flag!: Phaser.Types.Physics.Arcade.ImageWithStaticBody;

  constructor() { super("Jump"); }

  init(data: { levelId: string }) {
    this.level = getLevel(data.levelId);
    this.hearts = JUMP_HEARTS;
    this.coins = this.correct = this.asked = 0;
    this.options = [];
    this.question = null;
    this.ended = false;
    this.reviving = false;
    this.deaths = 0;
    this.lastSafeX = 120;
    this.pool = this.wordPool();
  }

  // Từ dùng để hỏi: ưu tiên từ đã học của khu màn này → mọi từ đã học → từ của các gói đang mở.
  private wordPool(): Word[] {
    const s = getState();
    const learned = Object.keys(s.words).map(getWord).filter(Boolean);
    const zoneLearned = learned.filter(w => w.zone === this.level.zone);
    if (zoneLearned.length >= 3) return zoneLearned;
    if (learned.length >= 3) return learned;
    const open = PACKS.filter(p => isUnlocked(s, p)).flatMap(p => p.words);
    return open.length >= 3 ? open : ALL_WORDS.slice(0, 10);
  }

  create() {
    this.physics.resume(); // phòng khi lượt trước kết thúc lúc đang dừng hồi sinh
    this.makeTextures();
    const { width } = this.level;
    this.physics.world.setBounds(0, 0, width, LEVEL_H + 400);
    this.physics.world.gravity.y = GRAVITY;
    this.physics.world.setBoundsCollision(true, true, false, false);

    this.buildBackground();
    this.solids = this.physics.add.staticGroup();
    this.blocks = this.physics.add.staticGroup();
    this.buildGround();
    this.buildPlatforms();
    this.buildBlocks();
    this.buildCoinsAndFlag();

    this.player = this.physics.add.sprite(120, GROUND_Y - 40, "jp-avocado");
    this.player.setCollideWorldBounds(true).setDepth(50);
    this.player.body!.setSize(38, 54).setOffset(8, 10);
    this.physics.add.collider(this.player, this.solids);
    this.physics.add.collider(this.player, this.blocks, (_p, b) => this.hitBlock(b as Phaser.Types.Physics.Arcade.ImageWithStaticBody));
    this.physics.add.overlap(this.player, this.coinGroup, (_p, coin) => {
      (coin as Phaser.Physics.Arcade.Image).destroy();
      this.coins += JUMP_COIN_VALUE;
      play("coin", 0.06);
      this.emitHud();
    });
    this.physics.add.overlap(this.player, this.flag, () => this.finish(true));

    const cam = this.cameras.main;
    cam.setBounds(0, 0, width, LEVEL_H).startFollow(this.player, true, 0.15, 0.1).setDeadzone(80, 200);
    this.fitCamera();
    this.scale.on("resize", this.fitCamera, this);

    const kb = this.input.keyboard!;
    this.keys = {
      left: kb.addKey("LEFT"), right: kb.addKey("RIGHT"), up: kb.addKey("UP"),
      a: kb.addKey("A"), d: kb.addKey("D"), w: kb.addKey("W"), space: kb.addKey("SPACE"),
    };

    // Lời nhắc đầu màn, giống bảng gỗ trong game mẫu.
    this.speech(150, GROUND_Y - 110, "Phím mũi tên để chạy, SPACE để nhảy.\nĐội khối ? để hiện câu hỏi!", 5000);

    jumpState.running = jumpState.started = true;
    const onQuit = () => this.finish(false);
    EventBus.on("jump:quit", onQuit);
    const cleanup = () => {
      jumpState.running = false;
      EventBus.off("jump:quit", onQuit);
      EventBus.off("jump:revived");
      this.scale?.off("resize", this.fitCamera, this);
      jumpPad.left = jumpPad.right = jumpPad.jump = false;
    };
    // Dọn cả khi scene tắt (shutdown) lẫn khi cả game bị huỷ (destroy) — React StrictMode ở chế độ dev
    // tạo game 2 lần, game bị huỷ mà còn nghe EventBus sẽ làm hỏng game thật.
    this.events.once("shutdown", cleanup);
    this.events.once("destroy", cleanup);
    this.emitHud();
  }

  // Giữ khung cao 720 vừa khít màn hình, rộng tùy theo máy.
  private fitCamera() {
    const cam = this.cameras.main;
    cam.setZoom(this.scale.height / LEVEL_H);
  }

  // ---------- Đồ họa vẽ bằng code (phong cách tròn trịa, màu tươi) ----------

  private makeTextures() {
    if (this.textures.exists("jp-avocado")) return;
    const g = this.make.graphics({}, false);

    // Nhân vật quả bơ: dáng quả lê (đầu nhỏ, bụng to), vỏ xanh đậm, ruột vàng chanh, hạt nâu ở bụng.
    const avo = (c: number, grow: number) => {
      g.fillStyle(c);
      g.fillCircle(27, 22, 15 + grow);   // phần đầu
      g.fillCircle(27, 42, 21 + grow);   // phần bụng
      g.fillRect(12 - grow, 22, 30 + grow * 2, 20);
    };
    avo(0x2f4a12, 3);                    // viền ngoài
    avo(0x5a8f29, 0);                    // vỏ xanh
    g.fillStyle(0xd9ec8a);               // ruột
    g.fillCircle(27, 24, 11).fillCircle(27, 42, 17).fillRect(16, 24, 22, 18);
    g.fillStyle(0xeef7b8).fillCircle(21, 20, 4);       // ánh sáng
    g.fillStyle(0x5a3a1c).fillCircle(27, 45, 10);      // hạt bơ
    g.fillStyle(0x8a5a2b).fillCircle(27, 45, 8);
    g.fillStyle(0xb07a45).fillCircle(24, 42, 3);
    g.fillStyle(0x6b4a1f).fillRect(26, 1, 3, 7);       // cuống
    g.fillStyle(0x3fae3f).fillEllipse(33, 5, 12, 6);   // lá
    g.fillStyle(0xffffff).fillCircle(21, 26, 5).fillCircle(33, 26, 5);   // mắt
    g.fillStyle(0x222222).fillCircle(22, 27, 2.6).fillCircle(34, 27, 2.6);
    g.fillStyle(0xffffff).fillCircle(23, 26, 1).fillCircle(35, 26, 1);
    g.fillStyle(0xff8a8a, 0.75).fillCircle(15, 32, 3.5).fillCircle(39, 32, 3.5); // má hồng
    g.lineStyle(2.5, 0x2f4a12).beginPath().arc(27, 31, 3.5, 0.2, Math.PI - 0.2).strokePath(); // miệng cười
    g.generateTexture("jp-avocado", 54, 66); g.clear();

    // Đồng xu có ngôi sao.
    g.fillStyle(0xd99a00).fillCircle(15, 15, 15);
    g.fillStyle(0xffcc33).fillCircle(15, 15, 12);
    g.fillStyle(0xfff1a8).fillPoints(starPoints(15, 15, 7, 3.2), true);
    g.generateTexture("jp-coin", 30, 30); g.clear();

    // Gạch vàng bo góc và khối ? (đã dùng thì xỉn màu).
    const brick = (key: string, top: number, bottom: number) => {
      g.fillStyle(bottom).fillRoundedRect(0, 0, BRICK, BRICK, 10);
      g.fillStyle(top).fillRoundedRect(0, 0, BRICK, BRICK - 7, 10);
      g.fillStyle(0xffffff, 0.35).fillRoundedRect(8, 6, BRICK - 16, 6, 3);
      g.fillStyle(bottom).fillCircle(10, BRICK - 16, 2.5).fillCircle(BRICK - 10, BRICK - 16, 2.5);
      g.generateTexture(key, BRICK, BRICK); g.clear();
    };
    brick("jp-brick", 0xffc94d, 0xe39a1c);
    brick("jp-qblock", 0xffd84d, 0xe08a12);
    brick("jp-used", 0xc9a77a, 0x9c7a50);

    // Cờ đích.
    g.fillStyle(0x7d5230).fillRect(6, 0, 6, 200);
    g.fillStyle(0xffd84d).fillCircle(9, 4, 7);
    g.fillStyle(0xe5534b).fillTriangle(12, 14, 70, 34, 12, 54);
    g.generateTexture("jp-flag", 72, 200); g.clear();

    // Mây.
    g.fillStyle(0xffffff).fillCircle(40, 40, 30).fillCircle(75, 30, 36).fillCircle(110, 42, 28).fillRoundedRect(20, 40, 110, 30, 15);
    g.fillStyle(0xe3f2ff).fillRoundedRect(28, 58, 96, 10, 5);
    g.generateTexture("jp-cloud", 150, 75); g.clear();

    // Hoa và bụi cỏ trang trí.
    g.fillStyle(0x2f9e44).fillTriangle(0, 18, 6, 0, 10, 18).fillTriangle(8, 18, 14, 2, 18, 18);
    g.generateTexture("jp-grass", 18, 18); g.clear();
    g.fillStyle(0x2f9e44).fillRect(6, 10, 2, 10);
    g.fillStyle(0xffffff).fillCircle(4, 6, 4).fillCircle(10, 6, 4).fillCircle(7, 2, 4).fillCircle(7, 10, 4);
    g.fillStyle(0xffd43b).fillCircle(7, 6, 3);
    g.generateTexture("jp-flower", 14, 20);
    g.destroy();
  }

  private buildBackground() {
    const W = this.level.width;
    // Trời xanh chuyển sáng dần về chân trời (đứng yên khi camera chạy).
    const sky = this.add.graphics().setScrollFactor(0).setDepth(-100);
    sky.fillGradientStyle(0x63c7ff, 0x63c7ff, 0xd8f3ff, 0xd8f3ff, 1).fillRect(-200, -200, 3000, LEVEL_H + 400);
    const sun = this.add.graphics().setScrollFactor(0.05).setDepth(-95);
    sun.fillStyle(0xfff6c4, 0.5).fillCircle(1100, 110, 110).fillStyle(0xfff3b0).fillCircle(1100, 110, 70);

    // Mây trôi chậm (parallax).
    for (let x = 100; x < W * 0.4 + 1600; x += 420) {
      const c = this.add.image(x, 60 + ((x * 7) % 140), "jp-cloud").setScrollFactor(0.25).setDepth(-90).setAlpha(0.95);
      this.tweens.add({ targets: c, x: x + 40, duration: 4000 + (x % 1700), yoyo: true, repeat: -1, ease: "Sine.inOut" });
    }
    // Hai lớp đồi xanh + cây: vẽ 1 lần thành ảnh lặp (TileSprite) để mỗi khung hình không phải vẽ lại.
    const hills = (key: string, factor: number, color: number, top: number, amp: number, period: number, depth: number, trees = false) => {
      const tileW = period * 2, h = LEVEL_H - top + amp;
      if (!this.textures.exists(key)) {
        const g = this.make.graphics({}, false);
        g.fillStyle(color);
        for (let x = 0; x <= tileW; x += period) g.fillEllipse(x, amp, period * 1.6, amp * 2);
        g.fillRect(0, amp, tileW, h);
        if (trees) {
          g.fillStyle(0x4f9a52).fillRect(period / 2 - 5, amp - 70, 10, 50);
          g.fillStyle(0x6cc36a).fillCircle(period / 2, amp - 85, 32).fillCircle(period / 2 - 22, amp - 70, 22).fillCircle(period / 2 + 22, amp - 70, 22);
        }
        g.generateTexture(key, tileW, h);
        g.destroy();
      }
      this.add.tileSprite(-200, top - amp, W * factor + 3000, h, key).setOrigin(0).setScrollFactor(factor).setDepth(depth);
    };
    hills("jp-hills-far", 0.3, 0xbfe8a8, 520, 120, 520, -80);
    hills("jp-hills-near", 0.55, 0x8fd57a, 590, 90, 380, -70, true);
  }

  private buildGround() {
    const H = LEVEL_H - GROUND_Y;
    for (const [x0, x1] of this.level.ground) {
      const w = x1 - x0;
      // Vẽ đoạn đất (cỏ viền sóng + đất chấm) một lần thành ảnh.
      const key = `jp-ground-${this.level.id}-${x0}`;
      if (!this.textures.exists(key)) {
        const g = this.make.graphics({}, false);
        g.fillStyle(0xe8a35c).fillRect(0, 18, w, H);
        g.fillStyle(0xc9803d);
        for (let x = 14; x < w - 6; x += 37) g.fillCircle(x, 50 + ((x * 13) % 60), 3).fillCircle(x + 17, 80 + ((x * 7) % 20), 2);
        g.fillStyle(0x5cbf4a).fillRect(0, 0, w, 22);
        for (let x = 12; x < w; x += 24) g.fillCircle(x, 20, 12);
        g.fillStyle(0x8ee06a).fillRect(0, 0, w, 8);
        g.generateTexture(key, w, H);
        g.destroy();
      }
      this.add.image(x0, GROUND_Y, key).setOrigin(0).setDepth(10);
      for (let x = x0 + 30; x < x1 - 20; x += 90) {
        this.add.image(x, GROUND_Y + 1, (x / 90) % 3 < 1 ? "jp-flower" : "jp-grass").setOrigin(0.5, 1).setDepth(11);
      }
      // Khối va chạm vô hình cho phần đất.
      this.solids.add(this.add.zone(x0 + w / 2, GROUND_Y + H / 2, w, H));
    }
  }

  private buildPlatforms() {
    for (const p of this.level.platforms) {
      for (let i = 0; i < p.n; i++) {
        const b = this.solids.create(p.x + i * BRICK + BRICK / 2, p.y, "jp-brick") as Phaser.Physics.Arcade.Image;
        b.setDepth(20);
      }
    }
  }

  private buildBlocks() {
    for (const p of this.level.blocks) {
      const b = this.blocks.create(p.x, p.y, "jp-qblock") as Phaser.Types.Physics.Arcade.ImageWithStaticBody;
      b.setDepth(20).setData("used", false);
      const mark = this.add.text(p.x, p.y - 3, "?", { fontFamily: UI_FONT, fontSize: "30px", fontStyle: "900", color: "#8a4b00" })
        .setOrigin(0.5).setDepth(21);
      b.setData("mark", mark);
      this.tweens.add({ targets: mark, scale: 1.15, duration: 600, yoyo: true, repeat: -1, ease: "Sine.inOut" });
    }
  }

  private buildCoinsAndFlag() {
    const coins = this.physics.add.group({ allowGravity: false, immovable: true });
    for (const c of this.level.coins) {
      const coin = coins.create(c.x, c.y, "jp-coin") as Phaser.Physics.Arcade.Image;
      coin.setDepth(15);
      this.tweens.add({ targets: coin, scaleX: 0.3, duration: 500, yoyo: true, repeat: -1, ease: "Sine.inOut", delay: (c.x * 3) % 500 });
    }
    this.coinGroup = coins;
    this.flag = this.physics.add.staticImage(this.level.flagX, GROUND_Y - 100, "jp-flag").setDepth(12);
  }

  // ---------- Câu hỏi ở khối ? ----------

  private hitBlock(b: Phaser.Types.Physics.Arcade.ImageWithStaticBody) {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    if (!body.touching.up || b.getData("used") || this.question) return;
    b.setData("used", true).setTexture("jp-used");
    (b.getData("mark") as Phaser.GameObjects.Text).setText("✓").setColor("#6b4c2a");
    this.tweens.add({ targets: b, y: b.y - 10, duration: 80, yoyo: true });
    play("bump");
    this.ask(b.x, b.y);
  }

  private ask(x: number, y: number) {
    const answer = Phaser.Utils.Array.GetRandom(this.pool);
    const others = Phaser.Utils.Array.Shuffle(this.pool.filter(w => w.id !== answer.id && w.ko !== answer.ko)).slice(0, 2);
    while (others.length < 2) others.push(Phaser.Utils.Array.GetRandom(ALL_WORDS.filter(w => w.id !== answer.id)));
    this.asked++;

    // Bong bóng nghĩa tiếng Việt phía trên khối.
    this.question = this.speech(x - 20, y - 70, `🇻🇳 ${answer.vi}\nNhặt đúng chữ tiếng Hàn!`);

    // 3 chữ Hangul bật ra từ khối rồi lơ lửng trên cao phía trước: phải NHẢY lên chạm mới chọn,
    // nên đi bộ bên dưới để tới chữ xa hơn sẽ không chọn nhầm.
    const choices = Phaser.Utils.Array.Shuffle([answer, ...others]);
    const spots = this.groundSpots(x + 150, 3, 150);
    choices.forEach((w, i) => {
      const box = this.wordBubble(x, y - 20, w.ko).setScale(0.3);
      const opt: Option = { box, word: w, correct: w.id === answer.id };
      this.options.push(opt);
      this.tweens.add({ targets: box, x: spots[i], scale: 1, duration: 420, delay: i * 90, ease: "Quad.Out" });
      this.tweens.add({
        targets: box, y: { from: y - 20, to: OPTION_Y }, duration: 420, delay: i * 90, ease: "Back.Out",
        onComplete: () => {
          if (!this.options.includes(opt)) return;
          this.physics.add.existing(box);
          const bb = box.body as Phaser.Physics.Arcade.Body;
          bb.setAllowGravity(false).setImmovable(true);
          bb.setSize(box.width, box.height).setOffset(-box.width / 2, -box.height / 2);
          this.physics.add.overlap(this.player, box, () => this.pick(opt));
          // Nhấp nhô nhẹ cho sinh động.
          this.tweens.add({ targets: box, y: OPTION_Y - 6, duration: 700 + i * 80, yoyo: true, repeat: -1, ease: "Sine.InOut" });
        },
      });
    });
    this.emitHud();
  }

  // Tìm n vị trí x có đất bên dưới, bắt đầu từ x, cách nhau gap.
  private groundSpots(x: number, n: number, gap: number) {
    // Có đất bên dưới, và không trùng gạch / khối ? phía trên (để chữ lơ lửng không bị che, nhảy chạm được).
    const clearAbove = (px: number) =>
      !this.level.platforms.some(p => px > p.x - 70 && px < p.x + p.n * BRICK + 70) &&
      !this.level.blocks.some(b => Math.abs(px - b.x) < 80);
    const onGround = (px: number) => this.level.ground.some(([a, b]) => px > a + 40 && px < b - 40) && clearAbove(px);
    const out: number[] = [];
    for (let px = x; out.length < n && px < this.level.width - 80; px += 30) {
      if (onGround(px) && (!out.length || px - out[out.length - 1] >= gap)) out.push(px);
    }
    for (let px = x - 200; out.length < n && px > 60; px -= 30) if (onGround(px)) out.push(px);
    return out;
  }

  private wordBubble(x: number, y: number, ko: string) {
    const text = this.add.text(0, 0, ko, { fontFamily: KO_FONT, fontSize: "30px", fontStyle: "bold", color: "#3b2a1a" }).setOrigin(0.5);
    const w = Math.max(70, text.width + 28), h = 54;
    const bg = this.add.graphics();
    bg.fillStyle(0x3b2a1a).fillRoundedRect(-w / 2, -h / 2 + 4, w, h, 16);
    bg.fillStyle(0xffffff).fillRoundedRect(-w / 2, -h / 2, w, h, 16);
    bg.lineStyle(3, 0x3b2a1a).strokeRoundedRect(-w / 2, -h / 2, w, h, 16);
    const c = this.add.container(x, y, [bg, text]).setSize(w, h).setDepth(40);
    return c;
  }

  private pick(opt: Option) {
    if (!this.options.includes(opt) || this.ended) return;
    const answer = this.options.find(o => o.correct)!.word;
    const { x, y } = opt.box;
    if (opt.correct) {
      this.correct++;
      this.coins += JUMP_CORRECT_COINS;
      play("correct");
      speakKorean(answer.ko);
      this.float(x, y - 40, `+${JUMP_CORRECT_COINS} 🪙  ${answer.ko} = ${answer.vi}`, "#ffe066");
      this.burst(x, y);
    } else {
      play("wrong");
      this.float(x, y - 40, `✗ ${answer.vi} là ${answer.ko}`, "#ff8a80");
      this.hurt();
    }
    this.clearQuestion();
    this.emitHud();
  }

  private clearQuestion() {
    this.options.forEach(o => { this.tweens.killTweensOf(o.box); o.box.destroy(); });
    this.options = [];
    this.question?.destroy();
    this.question = null;
  }

  // ---------- Hiệu ứng ----------

  private speech(x: number, y: number, msg: string, life = 0) {
    const text = this.add.text(0, 0, msg, { fontFamily: UI_FONT, fontSize: "22px", fontStyle: "bold", color: "#2b2b3a", align: "center", lineSpacing: 4 })
      .setOrigin(0.5);
    const w = text.width + 36, h = text.height + 24;
    const g = this.add.graphics();
    g.fillStyle(0x2b2b3a).fillRoundedRect(-w / 2 + 3, -h / 2 + 4, w, h, 18);
    g.fillStyle(0xffffff).fillRoundedRect(-w / 2, -h / 2, w, h, 18);
    g.lineStyle(3, 0x2b2b3a).strokeRoundedRect(-w / 2, -h / 2, w, h, 18);
    g.fillStyle(0xffffff).fillTriangle(-12, h / 2 - 2, 12, h / 2 - 2, 0, h / 2 + 14);
    g.lineStyle(3, 0x2b2b3a).lineBetween(-12, h / 2, 0, h / 2 + 14).lineBetween(12, h / 2, 0, h / 2 + 14);
    const c = this.add.container(Math.max(w / 2 + 10, x), y, [g, text]).setDepth(60);
    if (life) this.time.delayedCall(life, () => this.tweens.add({ targets: c, alpha: 0, duration: 400, onComplete: () => c.destroy() }));
    return c;
  }

  private float(x: number, y: number, msg: string, color: string) {
    const t = this.add.text(x, y, msg, { fontFamily: KO_FONT, fontSize: "24px", fontStyle: "bold", color, stroke: "#2b2b3a", strokeThickness: 5 })
      .setOrigin(0.5).setDepth(70);
    this.tweens.add({ targets: t, y: y - 80, alpha: 0, duration: 1600, ease: "Cubic.out", onComplete: () => t.destroy() });
  }

  private burst(x: number, y: number) {
    const em = this.add.particles(x, y, "jp-coin", {
      speed: { min: 120, max: 320 }, angle: { min: 200, max: 340 }, gravityY: 900, lifespan: 900,
      scale: { start: 0.7, end: 0 }, emitting: false,
    }).setDepth(65);
    em.explode(12);
    this.time.delayedCall(1000, () => em.destroy());
  }

  private hurt() {
    if (this.invulnerable > 0 || this.ended) return;
    this.hearts--;
    this.invulnerable = 1200;
    this.cameras.main.shake(200, 0.006);
    this.tweens.add({ targets: this.player, alpha: 0.2, duration: 100, yoyo: true, repeat: 5, onComplete: () => this.player.setAlpha(1) });
    this.emitHud();
    if (this.hearts <= 0) {
      this.deaths++;
      // Còn lượt hồi sinh → dừng màn, hiện câu hỏi tiếng Hàn. Hết lượt → kết thúc.
      if (this.deaths <= JUMP_MAX_REVIVES) this.time.delayedCall(450, () => this.askRevive());
      else this.time.delayedCall(500, () => this.finish(false));
    }
  }

  // ---------- Hồi sinh bằng câu hỏi ----------
  private askRevive() {
    if (this.ended) return;
    this.reviving = true;
    this.physics.pause();
    this.clearQuestion();
    play("fall");
    EventBus.once("jump:revived", (ok: boolean) => {
      this.reviving = false;
      if (!ok) { this.finish(false); return; }
      this.physics.resume();
      this.hearts = 1;
      this.invulnerable = 2500;
      const body = this.player.body as Phaser.Physics.Arcade.Body;
      if (this.player.y > GROUND_Y) this.player.setPosition(this.lastSafeX - 40, GROUND_Y - 80); // chết do rơi hố
      body.setVelocity(0, -300);
      this.tweens.add({ targets: this.player, alpha: 0.3, duration: 120, yoyo: true, repeat: 9, onComplete: () => this.player.setAlpha(1) });
      this.float(this.player.x, this.player.y - 70, "💖 Hồi sinh!", "#ff7aa8");
      play("unlock");
      this.emitHud();
    });
    EventBus.emit("jump:revive", { deathNo: this.deaths, wordIds: this.pool.map(w => w.id) });
  }

  private emitHud() {
    EventBus.emit("jump:hud", { hearts: this.hearts, coins: this.coins, correct: this.correct, asked: this.asked, levelName: this.level.name });
  }

  // ---------- Kết thúc màn ----------

  private finish(finished: boolean) {
    if (this.ended) return;
    this.ended = true;
    this.clearQuestion();
    if (finished) {
      this.coins += JUMP_FINISH_BONUS;
      play("unlock");
      this.player.setVelocity(0, -500);
      this.float(this.player.x, this.player.y - 80, `🏁 Về đích! +${JUMP_FINISH_BONUS} 🪙`, "#ffe066");
      for (let i = 0; i < 4; i++) this.time.delayedCall(i * 180, () => this.burst(this.player.x + Phaser.Math.Between(-80, 80), this.player.y - 60));
    } else if (this.hearts <= 0) {
      play("fall");
    }
    const result: JumpResult = { levelId: this.level.id, coins: this.coins, correct: this.correct, asked: this.asked, finished };
    this.time.delayedCall(finished ? 1500 : 300, () => {
      EventBus.emit("jump:end", result);
      this.scene.stop();
      this.scene.wake("Farm");
    });
  }

  // ---------- Điều khiển mỗi khung hình ----------

  update(_: number, delta: number) {
    if (this.ended || this.reviving) return;
    const k = this.keys;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const left = k.left.isDown || k.a.isDown || jumpPad.left;
    const right = k.right.isDown || k.d.isDown || jumpPad.right;
    const jumpHeld = k.space.isDown || k.up.isDown || k.w.isDown || jumpPad.jump;
    const jumpPressed = Phaser.Input.Keyboard.JustDown(k.space) || Phaser.Input.Keyboard.JustDown(k.up) || Phaser.Input.Keyboard.JustDown(k.w) || (jumpPad.jump && !this.padWasDown);
    this.padWasDown = jumpPad.jump;

    body.setVelocityX(left === right ? 0 : left ? -RUN : RUN);
    if (left !== right) this.player.setFlipX(left);

    // "Coyote time": vừa rời mép đất 0,1 giây vẫn nhảy được; "jump buffer": bấm nhảy hơi sớm vẫn tính.
    const onFloor = body.blocked.down || body.touching.down;
    this.coyote = onFloor ? 100 : Math.max(0, this.coyote - delta);
    this.jumpBuffer = jumpPressed ? 120 : Math.max(0, this.jumpBuffer - delta);
    if (this.jumpBuffer > 0 && this.coyote > 0) {
      body.setVelocityY(-JUMP_V);
      this.coyote = this.jumpBuffer = 0;
      play("jump", 0.05);
    }
    if (!jumpHeld && body.velocity.y < -360) body.setVelocityY(-360); // thả nút sớm → nhảy thấp hơn

    // Lắc lư khi chạy, nghiêng khi bay (chỉ xoay hình, không đổi hộp va chạm).
    this.player.setAngle(onFloor
      ? (left !== right ? Math.sin(this.time.now / 70) * 8 : 0)
      : Phaser.Math.Clamp(body.velocity.x / 30, -10, 10));

    if (onFloor && this.level.ground.some(([a, b]) => this.player.x > a + 30 && this.player.x < b - 30)) this.lastSafeX = this.player.x;
    this.invulnerable = Math.max(0, this.invulnerable - delta);

    // Rơi xuống hố → mất tim, quay lại chỗ đứng an toàn gần nhất.
    if (this.player.y > LEVEL_H + 60) {
      play("fall");
      this.invulnerable = 0;
      this.hurt();
      if (this.hearts > 0) {
        this.player.setPosition(this.lastSafeX - 40, GROUND_Y - 80);
        body.setVelocity(0, 0);
      }
    }

    // Chữ rơi xuống hố mà chưa ai nhặt → bỏ câu đó, không phạt.
    if (this.options.length && this.options.every(o => o.box.y > LEVEL_H + 40)) this.clearQuestion();
  }
}

function starPoints(cx: number, cy: number, outer: number, inner: number) {
  const pts: Phaser.Math.Vector2[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(new Phaser.Math.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
  }
  return pts;
}
