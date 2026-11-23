import Phaser from "phaser";
import { ANIMALS, PLOT_COLS, PLOTS_PER_ZONE, PRODUCTS, ZONE_PRICE } from "../logic/config";
import { growStage, plotPriceFor, timeLeft, zoneOpen } from "../logic/plotStage";
import { zoneOfPlot, type Animal } from "../logic/gameState";
import { getState, subscribe } from "../logic/store";
import { getPack, zoneName } from "../data/words";
import { EventBus, joystick, type Focus } from "./EventBus";
import { makeTextures, TILE } from "./textures";

const COLS = 26;
const ROWS = 31;
const GATE_ROW = 19;                // hàng rào ngăn Khu 1 (trên) và Khu 2 (dưới)
const FIELDS: Record<number, { x: number; y: number }> = {
  1: { x: 10 * TILE, y: 5 * TILE },
  2: { x: 10 * TILE, y: 22 * TILE },
};
// Chuồng trại: hình chữ nhật (đơn vị px) phía nam con đường, trên hàng rào Khu 2.
const PEN = { x: 13.6 * TILE, y: 15.5 * TILE, w: 9.6 * TILE, h: 2.9 * TILE };
const PLOT_STEP = TILE + 12;        // ô đất 48px + khe 12px
const SPEED = 190;                  // px/giây
const REACH = 70;                   // khoảng cách tương tác

type Target = {
  focus: NonNullable<Focus>; key: string; x: number; y: number; box: Phaser.Geom.Rectangle;
  enabled?: () => boolean;          // vd cổng Khu 2 chỉ tương tác được khi còn khóa
};
type AnimalView = { sprite: Phaser.GameObjects.Image; bubble: Phaser.GameObjects.Text; target: Target; moving?: Phaser.Tweens.Tween };
type PlotView = { soil: Phaser.GameObjects.Image; crop: Phaser.GameObjects.Image; label: Phaser.GameObjects.Text; bubble: Phaser.GameObjects.Text };

const TEXT = { fontFamily: "monospace", fontStyle: "bold", resolution: 2 };

export class FarmScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private keys!: Record<"up" | "down" | "left" | "right" | "w" | "a" | "s" | "d" | "space" | "e", Phaser.Input.Keyboard.Key>;
  private plots: PlotView[] = [];
  private targets: Target[] = [];
  private focusKey = "";
  private highlight!: Phaser.GameObjects.Graphics;
  private walkTo: { x: number; y: number; then?: Target } | null = null;
  private stepMs = 0;
  private stuckMs = 0;
  private solids: Phaser.Types.Physics.Arcade.ImageWithStaticBody[] = [];
  private gate!: Phaser.Types.Physics.Arcade.ImageWithStaticBody;
  private gateSign!: Phaser.GameObjects.Text;
  private fog!: Phaser.GameObjects.Rectangle;
  private animals = new Map<string, AnimalView>();
  private sky!: Phaser.GameObjects.Rectangle;

  constructor() { super("Farm"); }

  create() {
    makeTextures(this);
    const W = COLS * TILE, H = ROWS * TILE;
    this.physics.world.setBounds(0, 0, W, H);
    this.cameras.main.setBounds(0, 0, W, H).setBackgroundColor(0x6abe30);

    this.buildGround();
    this.buildDecor();
    this.buildBuildings();
    this.buildField(1);
    this.buildField(2);
    this.buildGate();
    this.buildRanch();
    this.buildButterflies();
    this.buildSky();

    // Nhân vật: hitbox nhỏ ở chân để đi sát vật thể cho tự nhiên.
    this.player = this.physics.add.sprite(9.5 * TILE, 11 * TILE, "player0").setCollideWorldBounds(true);
    this.player.body!.setSize(30, 18).setOffset(9, 30);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.physics.add.collider(this.player, [...this.solids, this.gate]);

    this.highlight = this.add.graphics().setDepth(5000);
    this.tweens.add({ targets: this.highlight, alpha: 0.35, duration: 500, yoyo: true, repeat: -1 });

    const kb = this.input.keyboard!;
    this.keys = {
      up: kb.addKey("UP"), down: kb.addKey("DOWN"), left: kb.addKey("LEFT"), right: kb.addKey("RIGHT"),
      w: kb.addKey("W"), a: kb.addKey("A"), s: kb.addKey("S"), d: kb.addKey("D"),
      space: kb.addKey("SPACE"), e: kb.addKey("E"),
    };
    kb.removeCapture("W,A,S,D,E,SPACE"); // để ô nhập liệu React vẫn gõ được các phím này

    // Chạm vào bãi cỏ trống → nhân vật tự đi tới đó.
    this.input.on("pointerdown", (p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length === 0) this.walkTo = { x: p.worldX, y: p.worldY };
    });

    this.render();
    const unsub = subscribe(() => this.render());
    const timer = this.time.addEvent({ delay: 1000, loop: true, callback: () => { this.renderPlots(); this.renderAnimals(); } });
    const skyTimer = this.time.addEvent({ delay: 30_000, loop: true, callback: () => this.updateSky() });

    // Hiệu ứng thu hoạch (React báo sau khi thu hoạch thành công).
    const onHarvestFx = (plotId: number, coins: number) => this.harvestFx(plotId, coins);
    // Vào màn nhảy: cho nông trại "ngủ", chạy cảnh Jump; xong thì Jump đánh thức lại.
    const onJumpStart = (levelId: string) => {
      joystick.x = joystick.y = 0;
      this.scene.launch("Jump", { levelId });
      this.scene.sleep();
    };
    const onFloat = (focus: NonNullable<Focus>, text: string) => this.floatAt(focus, text);
    EventBus.on("fx:harvest", onHarvestFx);
    EventBus.on("fx:float", onFloat);
    EventBus.on("jump:start", onJumpStart);
    this.events.on("wake", () => { this.walkTo = null; this.player.setVelocity(0, 0); this.render(); });
    const cleanup = () => {
      unsub(); timer.remove(); skyTimer.remove();
      EventBus.off("fx:harvest", onHarvestFx);
      EventBus.off("fx:float", onFloat);
      EventBus.off("jump:start", onJumpStart);
    };
    // Dọn cả khi scene tắt (shutdown) lẫn khi cả game bị huỷ (destroy) — React StrictMode ở chế độ dev
    // tạo game 2 lần, game bị huỷ mà còn nghe EventBus sẽ làm hỏng game thật.
    this.events.once("shutdown", cleanup);
    this.events.once("destroy", cleanup);
  }

  // ---------- Dựng bản đồ ----------

  private isPath(x: number, y: number) {
    return x === 7 || x === 8 || y === 13 || y === 14 || y === 28 || y === 29;
  }

  private buildGround() {
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const key = this.isPath(x, y) ? "path" : `grass${(x * 7 + y * 13) % 3}`;
        const img = this.add.image(x * TILE, y * TILE, key).setOrigin(0).setDepth(-10);
        if (y > GATE_ROW && !this.isPath(x, y)) img.setTint(0xc9ecd2); // Khu 2: cỏ xanh mát hơn
      }
    }
  }

  private buildDecor() {
    const trees = [[0.4, 0.2], [4.6, 0.1], [12, 0.4], [16.5, 0.9], [19.3, 0.2], [24.3, 3.8], [23.2, 10.2],
      [0.6, 15.6], [4.2, 17.4], [24.4, 16.2], [16.6, 11.6], [5.6, 15.2],
      // Khu 2
      [0.8, 21], [4.6, 23.6], [0.5, 26.4], [17.5, 21.2], [22, 23], [24.2, 26.6], [13, 29.6], [19, 29.4], [3.5, 29.6]];
    for (const [tx, ty] of trees) {
      const img = this.add.image(tx * TILE, ty * TILE, "tree").setOrigin(0);
      img.setDepth(img.y + img.height);
      this.tweens.add({ targets: img, scaleY: 1.03, duration: 1400 + tx * 37, yoyo: true, repeat: -1, ease: "Sine.inOut" });
    }
    let seed = 3;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 48; i++) {
      const x = Math.floor(rand() * COLS), y = Math.floor(rand() * ROWS);
      const inField = (x >= 9 && x <= 15 && ((y >= 3 && y <= 9) || (y >= 20 && y <= 27))) || (x >= 10 && y >= 15 && y <= 18);
      if (this.isPath(x, y) || inField || y === GATE_ROW) continue;
      this.add.image(x * TILE, y * TILE, "flowers").setOrigin(0).setDepth(-5);
    }
  }

  private sign(x: number, y: number, text: string) {
    return this.add.text(x, y, text, {
      ...TEXT, fontSize: "15px", color: "#3b2a1a", backgroundColor: "#f3e3c3", padding: { x: 8, y: 4 },
    }).setOrigin(0.5).setDepth(4000);
  }

  private buildBuildings() {
    // Nhà Kho Từ.
    const hx = 1.5 * TILE, hy = 2 * TILE;
    const house = this.physics.add.staticImage(hx, hy, "house").setOrigin(0).refreshBody();
    house.setDepth(hy + house.height);
    this.sign(hx + 48, hy - 10, "📚 Kho Từ");
    this.addTarget({ kind: "storage" }, "storage", hx + 48, hy + 112, new Phaser.Geom.Rectangle(hx + 36, hy + 58, 24, 38));

    // Quầy Shop Hạt + người bán.
    const sx = 1.25 * TILE, sy = 8 * TILE;
    this.add.image(sx + 48, sy + 44, "npc").setOrigin(0.5, 1).setDepth(sy + 1);
    const stall = this.physics.add.staticImage(sx, sy, "stall").setOrigin(0).refreshBody();
    stall.setDepth(sy + 70);
    this.sign(sx + 48, sy - 14, "🌱 Shop Hạt");
    this.addTarget({ kind: "shop" }, "shop", sx + 48, sy + 92, new Phaser.Geom.Rectangle(sx, sy + 39, 96, 27));

    // Đồi Chữ: cửa vào màn nhảy.
    const jx = 18.5 * TILE, jy = 6.5 * TILE;
    const hill = this.add.image(jx, jy, "jumphill").setOrigin(0).setDepth(jy + 90);
    this.tweens.add({ targets: hill, y: jy - 3, duration: 900, yoyo: true, repeat: -1, ease: "Sine.inOut" });
    this.sign(jx + 60, jy - 14, "⛰️ Đồi Chữ");
    this.addTarget({ kind: "jump" }, "jump", jx + 60, jy + 104, new Phaser.Geom.Rectangle(jx, jy + 30, 120, 60));

    // Trường học: học Bảng chữ, Ngữ pháp, Luyện nghe, Ghép câu.
    const cx = 20.9 * TILE, cy = 1.4 * TILE;
    const school = this.physics.add.staticImage(cx, cy, "school").setOrigin(0).refreshBody();
    school.setDepth(cy + school.height);
    this.sign(cx + 60, cy - 12, "🏫 Trường học");
    this.add.text(cx + 60, cy + 70, "학교", { ...TEXT, fontSize: "11px", color: "#3b2a1a" }).setOrigin(0.5).setDepth(cy + school.height + 1);
    this.addTarget({ kind: "school" }, "school", cx + 60, cy + school.height + 20, new Phaser.Geom.Rectangle(cx + 50, cy + 80, 22, 28));

    this.solids.push(house, stall, school);
  }

  private buildField(zone: number) {
    const { x: fx, y: fy } = FIELDS[zone];
    const right = fx + (PLOT_COLS - 1) * PLOT_STEP + TILE;
    const bottom = fy + 2 * PLOT_STEP + TILE;
    // Hàng rào trên và dưới (chừa lối vào ở giữa hàng dưới).
    for (let x = fx - 36; x < right + 36; x += TILE) {
      this.add.image(x, fy - 44, "fence").setOrigin(0).setDepth(fy - 44);
      const mid = (fx + right) / 2;
      if (Math.abs(x + 24 - mid) > 40) this.add.image(x, bottom + 14, "fence").setOrigin(0).setDepth(bottom + 60);
    }
    this.sign((fx + right) / 2, fy - 52, `Khu ${zone} · ${zoneName(zone)}`);

    for (let local = 0; local < PLOTS_PER_ZONE; local++) {
      const id = (zone - 1) * PLOTS_PER_ZONE + local;
      const r = Math.floor(local / PLOT_COLS), c = local % PLOT_COLS;
      const x = fx + c * PLOT_STEP, y = fy + r * PLOT_STEP;
      const soil = this.add.image(x, y, "soil").setOrigin(0).setDepth(-1).setInteractive({ useHandCursor: true });
      // Gốc ảnh ở đáy giữa → cây đung đưa quanh gốc như bị gió thổi.
      const crop = this.add.image(x + 24, y + 42, "crop-seed").setOrigin(0.5, 1).setDepth(y + TILE);
      this.tweens.add({ targets: crop, angle: { from: -4, to: 4 }, duration: 1100 + local * 60, yoyo: true, repeat: -1, ease: "Sine.inOut" });
      const label = this.add.text(x + 24, y - 4, "", { ...TEXT, fontSize: "12px", color: "#fff", backgroundColor: "#3b2a1acc", padding: { x: 4, y: 1 } })
        .setOrigin(0.5).setDepth(4500);
      const bubble = this.add.text(x + 40, y - 2, "!", { ...TEXT, fontSize: "18px", color: "#3b2a1a", backgroundColor: "#ffe066", padding: { x: 6, y: 1 } })
        .setOrigin(0.5).setDepth(4600).setVisible(false);
      this.tweens.add({ targets: bubble, y: y - 10, duration: 450, yoyo: true, repeat: -1, ease: "Sine.inOut" });

      const target = this.addTarget({ kind: "plot", id }, `plot${id}`, x + 24, y + 24, new Phaser.Geom.Rectangle(x, y, TILE, TILE),
        () => zoneOpen(getState(), zone));
      soil.on("pointerdown", () => { if (zoneOpen(getState(), zone)) this.tapTarget(target); });
      this.plots[id] = { soil, crop, label, bubble };
    }
  }

  private buildGate() {
    // Hàng rào ngăn hai khu, chừa chỗ cho cổng ở lối đi giữa (cột 7–8).
    const fy = GATE_ROW * TILE + 14;
    for (let x = 0; x < COLS * TILE; x += TILE) {
      if (x === 7 * TILE || x === 8 * TILE) continue;
      const f = this.physics.add.staticImage(x, fy, "fence").setOrigin(0).refreshBody();
      f.setDepth(fy + 40);
      this.solids.push(f);
    }
    this.gate = this.physics.add.staticImage(7 * TILE, fy, "gate").setOrigin(0).refreshBody();
    this.gate.setDepth(fy + 48);
    this.gateSign = this.sign(8 * TILE, fy - 18, "");
    this.fog = this.add.rectangle(0, (GATE_ROW + 1) * TILE + 14, COLS * TILE, (ROWS - GATE_ROW) * TILE, 0x1d2b1f, 0.45)
      .setOrigin(0).setDepth(3900);
    this.addTarget({ kind: "gate", zone: 2 }, "gate2", 8 * TILE, fy + 24, new Phaser.Geom.Rectangle(7 * TILE, fy, 96, 48),
      () => !zoneOpen(getState(), 2));
  }

  private buildButterflies() {
    for (let i = 0; i < 6; i++) {
      const b = this.add.image(Phaser.Math.Between(2, COLS - 2) * TILE, Phaser.Math.Between(1, ROWS - 2) * TILE, "bfly0").setDepth(4200);
      this.time.addEvent({ delay: 140, loop: true, callback: () => b.setTexture(b.texture.key === "bfly0" ? "bfly1" : "bfly0") });
      const fly = () => this.tweens.add({
        targets: b, duration: Phaser.Math.Between(2500, 4500), ease: "Sine.inOut", onComplete: fly,
        x: Phaser.Math.Clamp(b.x + Phaser.Math.Between(-220, 220), 20, COLS * TILE - 20),
        y: Phaser.Math.Clamp(b.y + Phaser.Math.Between(-160, 160), 20, ROWS * TILE - 20),
      });
      fly();
    }
  }


  // ---------- Chuồng trại ----------

  private buildRanch() {
    // Hàng rào bao quanh chuồng (trên, dưới: rào ngang; hai bên: rào xoay dọc).
    for (let x = PEN.x; x < PEN.x + PEN.w; x += TILE) {
      this.add.image(x, PEN.y - 30, "fence").setOrigin(0).setDepth(PEN.y - 30);
      this.add.image(x, PEN.y + PEN.h - 6, "fence").setOrigin(0).setDepth(PEN.y + PEN.h + 40);
    }
    for (let y = PEN.y - 10; y < PEN.y + PEN.h; y += TILE) {
      this.add.image(PEN.x - 6, y + 24, "fence").setAngle(90).setDepth(y + 40);
      this.add.image(PEN.x + PEN.w + 6, y + 24, "fence").setAngle(90).setDepth(y + 40);
    }
    this.add.image(PEN.x + PEN.w - 80, PEN.y + 20, "trough").setOrigin(0).setDepth(PEN.y + 44);
    this.add.image(PEN.x + 70, PEN.y + PEN.h - 40, "trough").setOrigin(0).setDepth(PEN.y + PEN.h - 16);

    // Nhà kho đỏ + Chủ Chuồng Trại bên trái chuồng.
    const bx = 10.2 * TILE, by = 15 * TILE;
    const barn = this.physics.add.staticImage(bx, by, "barn").setOrigin(0).refreshBody();
    barn.setDepth(by + barn.height);
    this.solids.push(barn);
    const npc = this.add.image(bx + 45, by + barn.height + 40, "rancher").setOrigin(0.5, 1).setDepth(by + barn.height + 40);
    this.tweens.add({ targets: npc, y: npc.y - 3, duration: 700, yoyo: true, repeat: -1, ease: "Sine.inOut" });
    this.sign(bx + 45, by - 12, "🐔 Chuồng trại");
    this.addTarget({ kind: "ranch" }, "ranch", bx + 45, by + barn.height + 30, new Phaser.Geom.Rectangle(bx + 25, by + barn.height - 8, 40, 50));
  }

  private renderAnimals() {
    const list = getState().animals;
    const now = Date.now();
    // Xóa con đã không còn trong save (vd bản save khác).
    for (const [id, v] of this.animals) {
      if (!list.some(a => a.id === id)) {
        v.moving?.stop(); v.sprite.destroy(); v.bubble.destroy();
        this.targets = this.targets.filter(t => t !== v.target);
        this.animals.delete(id);
      }
    }
    list.forEach(a => {
      const v = this.animals.get(a.id) ?? this.spawnAnimal(a);
      const ready = a.readyAt !== null && now >= a.readyAt;
      const busy = a.readyAt !== null && now < a.readyAt;
      v.bubble.setText(ready ? PRODUCTS[ANIMALS[a.type].product].emoji : busy ? "💤" : "🌾?");
      v.bubble.setBackgroundColor(ready ? "#ffe066" : busy ? "#ffffffaa" : "#fff3d6");
    });
  }

  private spawnAnimal(a: Animal): AnimalView {
    const x = Phaser.Math.Between(PEN.x + 40, PEN.x + PEN.w - 40);
    const y = Phaser.Math.Between(PEN.y + 30, PEN.y + PEN.h - 20);
    const sprite = this.add.image(x, y, `animal-${a.type}`).setOrigin(0.5, 1);
    const bubble = this.add.text(x, y - 52, "", { ...TEXT, fontSize: "16px", padding: { x: 4, y: 2 } }).setOrigin(0.5).setDepth(4600);
    const target = this.addTarget({ kind: "animal", id: a.id }, `animal-${a.id}`, x, y - 10, new Phaser.Geom.Rectangle(x - 24, y - 44, 48, 44));
    const v: AnimalView = { sprite, bubble, target };
    this.animals.set(a.id, v);
    sprite.setInteractive({ useHandCursor: true }).on("pointerdown", () => this.tapTarget(target));
    // Đi lang thang trong chuồng, thỉnh thoảng đứng nghỉ.
    const wander = () => {
      if (!sprite.active) return;
      const nx = Phaser.Math.Clamp(sprite.x + Phaser.Math.Between(-90, 90), PEN.x + 36, PEN.x + PEN.w - 36);
      const ny = Phaser.Math.Clamp(sprite.y + Phaser.Math.Between(-40, 40), PEN.y + 34, PEN.y + PEN.h - 14);
      sprite.setFlipX(nx < sprite.x);
      v.moving = this.tweens.add({
        targets: sprite, x: nx, y: ny, duration: Phaser.Math.Between(1800, 3200), ease: "Sine.inOut",
        delay: Phaser.Math.Between(400, 2200), onComplete: wander,
      });
    };
    wander();
    return v;
  }

  // Đồng bộ vị trí bong bóng + điểm tương tác theo con vật đang di chuyển.
  private followAnimals() {
    for (const v of this.animals.values()) {
      const { x, y } = v.sprite;
      v.sprite.setDepth(y);
      v.bubble.setPosition(x, y - 56 + Math.sin(this.time.now / 300) * 3);
      v.target.x = x; v.target.y = y - 10;
      v.target.box.setTo(x - 24, y - 44, 48, 44);
    }
    if (this.focusKey.startsWith("animal-")) {
      const t = this.targets.find(tt => tt.key === this.focusKey);
      if (t) { this.highlight.clear(); this.highlight.lineStyle(4, 0xffe066).strokeRectShape(Phaser.Geom.Rectangle.Inflate(Phaser.Geom.Rectangle.Clone(t.box), 4, 4)); }
    }
  }

  // Chữ nổi lên tại vật đang tương tác (vd "+1 🥚", "Ăn no rồi!").
  private floatAt(focus: NonNullable<Focus>, text: string) {
    const key = focus.kind === "plot" ? `plot${focus.id}` : focus.kind === "animal" ? `animal-${focus.id}` : focus.kind;
    const t = this.targets.find(tt => tt.key === key);
    const x = t?.x ?? this.player.x, y = (t?.box.y ?? this.player.y - 40);
    const label = this.add.text(x, y, text, { ...TEXT, fontSize: "18px", color: "#ffe066", stroke: "#3b2a1a", strokeThickness: 4 })
      .setOrigin(0.5).setDepth(4800);
    this.tweens.add({ targets: label, y: y - 60, alpha: 0, duration: 1200, ease: "Cubic.out", onComplete: () => label.destroy() });
    if (focus.kind === "animal") {
      const v = this.animals.get(focus.id);
      if (v) this.tweens.add({ targets: v.sprite, scaleY: 1.25, scaleX: 0.85, duration: 120, yoyo: true, repeat: 1 });
    }
  }

  // ---------- Bầu trời theo giờ thật: sáng / chiều vàng / đêm xanh ----------

  private buildSky() {
    this.sky = this.add.rectangle(0, 0, 4000, 4000, 0x000000, 0).setOrigin(0).setScrollFactor(0).setDepth(6000);
    this.updateSky();
  }

  private updateSky() {
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    let color = 0x000000, alpha = 0;
    if (h >= 17 && h < 19) { color = 0xff8a3d; alpha = 0.12 * (h - 17) / 2 + 0.04; }   // hoàng hôn
    else if (h >= 19 || h < 5) { color = 0x1a2a6c; alpha = 0.32; }                         // đêm
    else if (h >= 5 && h < 6.5) { color = 0xffc78a; alpha = 0.1; }                          // bình minh
    this.sky.setFillStyle(color, alpha);
  }

  private addTarget(focus: NonNullable<Focus>, key: string, x: number, y: number, box: Phaser.Geom.Rectangle, enabled?: () => boolean) {
    const t: Target = { focus, key, x, y, box, enabled };
    this.targets.push(t);
    return t;
  }

  // ---------- Vẽ lại theo state ----------

  private render() {
    const s = getState();
    const open2 = zoneOpen(s, 2);
    this.fog.setVisible(!open2);
    this.gate.setVisible(!open2);
    this.gate.body.enable = !open2;
    this.gateSign.setText(open2 ? `⬇ Khu 2 · ${zoneName(2)}` : `🔒 Khu 2 · ${ZONE_PRICE[2]} 🪙`);
    this.renderPlots();
    this.renderAnimals();
  }

  private renderPlots() {
    const s = getState();
    const now = Date.now();
    s.plots.forEach((plot, id) => {
      const v = this.plots[id];
      if (!v) return;
      if (!zoneOpen(s, zoneOfPlot(id))) {
        v.soil.setAlpha(0.25).setTint(0x8aa070);
        v.crop.setVisible(false); v.bubble.setVisible(false); v.label.setVisible(false);
        return;
      }
      if (!plot.owned) {
        v.soil.setAlpha(0.4).setTint(0xb8d890);
        v.crop.setVisible(false);
        v.bubble.setVisible(false);
        v.label.setText(`🔒 ${plotPriceFor(s, id)}`).setY(v.soil.y + 24).setDepth(v.soil.y).setVisible(true);
        return;
      }
      v.soil.setAlpha(1).clearTint();
      v.label.setY(v.soil.y - 4).setDepth(4500);
      if (!plot.crop) {
        v.crop.setVisible(false);
        v.bubble.setVisible(false);
        v.label.setVisible(false);
        return;
      }
      const stage = growStage(plot.crop, now);
      const cropId = getPack(plot.crop.packId)?.crop.id ?? "carrot";
      v.crop.setTexture(stage === "ready" ? `crop-${cropId}` : `crop-${stage}`).setVisible(true);
      v.soil.setTint(stage === "ready" ? 0xffffff : 0xc9a27a); // đất ẩm khi cây đang lớn
      v.bubble.setVisible(stage === "ready");
      v.label.setText(timeLeft(plot.crop, now)).setVisible(stage !== "ready");
    });
  }

  // Pháo hoa lá + chữ "+coin" bay lên ở ô vừa thu hoạch.
  private harvestFx(plotId: number, coins: number) {
    const v = this.plots[plotId];
    if (!v) return;
    const x = v.soil.x + 24, y = v.soil.y + 20;
    for (const tex of ["spark", "leaf"]) {
      const em = this.add.particles(x, y, tex, {
        speed: { min: 80, max: 220 }, angle: { min: 200, max: 340 }, gravityY: 400,
        lifespan: 800, scale: { start: 1.2, end: 0 }, emitting: false,
      }).setDepth(4700);
      em.explode(14);
      this.time.delayedCall(1000, () => em.destroy());
    }
    const t = this.add.text(x, y - 10, `+${coins} 🪙`, { ...TEXT, fontSize: "18px", color: "#ffe066", stroke: "#3b2a1a", strokeThickness: 4 })
      .setOrigin(0.5).setDepth(4800);
    this.tweens.add({ targets: t, y: y - 70, alpha: 0, duration: 1100, ease: "Cubic.out", onComplete: () => t.destroy() });
  }

  // ---------- Điều khiển ----------

  private tapTarget(t: Target) {
    if (Phaser.Math.Distance.Between(this.player.x, this.player.y + 18, t.x, t.y) <= REACH + 20) {
      this.setFocus(t);
      EventBus.emit("action", t.focus);
    } else {
      this.walkTo = { x: t.x, y: t.y, then: t };
    }
  }

  private setFocus(t: Target | null) {
    const key = t?.key ?? "";
    if (key === this.focusKey) return;
    this.focusKey = key;
    this.highlight.clear();
    if (t) this.highlight.lineStyle(4, 0xffe066).strokeRectShape(Phaser.Geom.Rectangle.Inflate(Phaser.Geom.Rectangle.Clone(t.box), 4, 4));
    EventBus.emit("focus", t?.focus ?? null);
  }

  update(_: number, delta: number) {
    this.followAnimals();
    const k = this.keys;
    let vx = (k.right.isDown || k.d.isDown ? 1 : 0) - (k.left.isDown || k.a.isDown ? 1 : 0) + joystick.x;
    let vy = (k.down.isDown || k.s.isDown ? 1 : 0) - (k.up.isDown || k.w.isDown ? 1 : 0) + joystick.y;
    const typing = document.activeElement instanceof HTMLInputElement;
    if (typing) { vx = joystick.x; vy = joystick.y; }

    if (Math.hypot(vx, vy) > 0.15) {
      this.walkTo = null;
    } else if (this.walkTo) {
      const dx = this.walkTo.x - this.player.x, dy = this.walkTo.y - (this.player.y + 18);
      const dist = Math.hypot(dx, dy);
      const stopAt = this.walkTo.then ? REACH - 10 : 6;
      if (dist <= stopAt) {
        const then = this.walkTo.then;
        this.walkTo = null;
        vx = vy = 0;
        if (then) { this.setFocus(then); EventBus.emit("action", then.focus); }
      } else {
        vx = dx / dist; vy = dy / dist;
        // Bị vật cản chặn → trượt dọc theo nó (chỉ đi theo trục còn lại) để vòng qua.
        const b = this.player.body as Phaser.Physics.Arcade.Body;
        if (b.blocked.up || b.blocked.down) { vy = 0; vx = Math.abs(dx) > 8 ? Math.sign(dx) : -1; }
        if (b.blocked.left || b.blocked.right) { vx = 0; vy = Math.abs(dy) > 8 ? Math.sign(dy) : 1; }
        this.stuckMs = b.blocked.none ? 0 : this.stuckMs + delta;
        if (this.stuckMs > 1500) { this.walkTo = null; this.stuckMs = 0; } // kẹt quá lâu thì thôi
      }
    }

    const mag = Math.min(1, Math.hypot(vx, vy));
    if (mag > 0.15) {
      const len = Math.hypot(vx, vy);
      this.player.setVelocity((vx / len) * SPEED * mag, (vy / len) * SPEED * mag);
      this.stepMs += delta;
      this.player.setTexture(Math.floor(this.stepMs / 160) % 2 ? "player1" : "player0");
      if (Math.abs(vx) > 0.2) this.player.setFlipX(vx < 0);
    } else {
      this.player.setVelocity(0, 0).setTexture("player0");
    }
    this.player.setDepth(this.player.y + 24);

    // Tìm vật gần nhất trong tầm với để hiện nút hành động.
    let best: Target | null = null, bestD = REACH;
    for (const t of this.targets) {
      if (t.enabled && !t.enabled()) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y + 18, t.x, t.y);
      if (d < bestD) { best = t; bestD = d; }
    }
    this.setFocus(best);

    if (!typing && (Phaser.Input.Keyboard.JustDown(k.space) || Phaser.Input.Keyboard.JustDown(k.e)) && best) {
      EventBus.emit("action", best.focus);
    }
  }
}
