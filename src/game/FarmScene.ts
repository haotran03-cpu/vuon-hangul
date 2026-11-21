import Phaser from "phaser";
import { PLOT_COLS, plotPrice } from "../logic/config";
import { growStage, timeLeft } from "../logic/plotStage";
import { getState, subscribe } from "../logic/store";
import { getPack, ZONE_NAME } from "../data/words";
import { EventBus, joystick, type Focus } from "./EventBus";
import { makeTextures, TILE } from "./textures";

const COLS = 26;
const ROWS = 20;
const FIELD_X = 10 * TILE;          // góc trái trên của ruộng
const FIELD_Y = 5 * TILE;
const PLOT_STEP = TILE + 12;        // ô đất 48px + khe 12px
const SPEED = 190;                  // px/giây
const REACH = 70;                   // khoảng cách tương tác

type Target = { focus: NonNullable<Focus>; key: string; x: number; y: number; box: Phaser.Geom.Rectangle };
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
  private solids: Phaser.Types.Physics.Arcade.ImageWithStaticBody[] = [];

  constructor() { super("Farm"); }

  create() {
    makeTextures(this);
    const W = COLS * TILE, H = ROWS * TILE;
    this.physics.world.setBounds(0, 0, W, H);
    this.cameras.main.setBounds(0, 0, W, H).setBackgroundColor(0x6abe30);

    this.buildGround();
    this.buildDecor();
    this.buildBuildings();
    this.buildField();

    // Nhân vật: hitbox nhỏ ở chân để đi sát vật thể cho tự nhiên.
    this.player = this.physics.add.sprite(9.5 * TILE, 11 * TILE, "player0").setCollideWorldBounds(true);
    this.player.body!.setSize(30, 18).setOffset(9, 30);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.physics.add.collider(this.player, this.solids);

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

    this.renderPlots();
    const unsub = subscribe(() => this.renderPlots());
    const timer = this.time.addEvent({ delay: 1000, loop: true, callback: () => this.renderPlots() });
    this.events.once("shutdown", () => { unsub(); timer.remove(); });
  }

  // ---------- Dựng bản đồ ----------

  private isPath(x: number, y: number) {
    return x === 7 || x === 8 || y === 13 || y === 14;
  }

  private buildGround() {
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const key = this.isPath(x, y) ? "path" : `grass${(x * 7 + y * 13) % 3}`;
        this.add.image(x * TILE, y * TILE, key).setOrigin(0).setDepth(-10);
      }
    }
  }

  private buildDecor() {
    const trees = [[0.4, 0.2], [4.6, 0.1], [12, 0.4], [16.5, 0.9], [21.5, 0.6], [24.3, 3.8], [23.2, 9.2],
      [0.6, 15.6], [4.2, 17.6], [12.6, 17.2], [19.8, 16.8], [24.2, 15.1], [10.2, 15.9], [17.3, 11.2]];
    for (const [tx, ty] of trees) {
      const img = this.add.image(tx * TILE, ty * TILE, "tree").setOrigin(0);
      img.setDepth(img.y + img.height);
    }
    let seed = 3;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 28; i++) {
      const x = Math.floor(rand() * COLS), y = Math.floor(rand() * ROWS);
      const inField = x >= 9 && x <= 15 && y >= 3 && y <= 9;
      if (this.isPath(x, y) || inField) continue;
      this.add.image(x * TILE, y * TILE, "flowers").setOrigin(0).setDepth(-5);
    }
    this.sign(19.5 * TILE, 15.6 * TILE, "Khu 2 · sắp mở 🔒");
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

    this.solids.push(house, stall);
  }

  private buildField() {
    const right = FIELD_X + (PLOT_COLS - 1) * PLOT_STEP + TILE;
    const bottom = FIELD_Y + 2 * PLOT_STEP + TILE;
    // Hàng rào trên và dưới (chừa lối vào ở giữa hàng dưới).
    for (let x = FIELD_X - 36; x < right + 36; x += TILE) {
      this.add.image(x, FIELD_Y - 44, "fence").setOrigin(0).setDepth(FIELD_Y - 44);
      const mid = (FIELD_X + right) / 2;
      if (Math.abs(x + 24 - mid) > 40) this.add.image(x, bottom + 14, "fence").setOrigin(0).setDepth(bottom + 60);
    }
    this.sign((FIELD_X + right) / 2, FIELD_Y - 52, `Khu 1 · ${ZONE_NAME}`);

    getState().plots.forEach((_, i) => {
      const r = Math.floor(i / PLOT_COLS), c = i % PLOT_COLS;
      const x = FIELD_X + c * PLOT_STEP, y = FIELD_Y + r * PLOT_STEP;
      const soil = this.add.image(x, y, "soil").setOrigin(0).setDepth(-1).setInteractive({ useHandCursor: true });
      const crop = this.add.image(x, y - 6, "crop-seed").setOrigin(0).setDepth(y + TILE);
      const label = this.add.text(x + 24, y - 4, "", { ...TEXT, fontSize: "12px", color: "#fff", backgroundColor: "#3b2a1acc", padding: { x: 4, y: 1 } })
        .setOrigin(0.5).setDepth(4500);
      const bubble = this.add.text(x + 40, y - 2, "!", { ...TEXT, fontSize: "18px", color: "#3b2a1a", backgroundColor: "#ffe066", padding: { x: 6, y: 1 } })
        .setOrigin(0.5).setDepth(4600).setVisible(false);
      this.tweens.add({ targets: bubble, y: y - 10, duration: 450, yoyo: true, repeat: -1, ease: "Sine.inOut" });

      const target = this.addTarget({ kind: "plot", id: i }, `plot${i}`, x + 24, y + 24, new Phaser.Geom.Rectangle(x, y, TILE, TILE));
      soil.on("pointerdown", () => this.tapTarget(target));
      this.plots.push({ soil, crop, label, bubble });
    });
  }

  private addTarget(focus: NonNullable<Focus>, key: string, x: number, y: number, box: Phaser.Geom.Rectangle) {
    const t = { focus, key, x, y, box };
    this.targets.push(t);
    return t;
  }

  // ---------- Vẽ lại ruộng theo state ----------

  private renderPlots() {
    const s = getState();
    const price = plotPrice(s.plots.filter(p => p.owned).length);
    const now = Date.now();
    s.plots.forEach((plot, i) => {
      const v = this.plots[i];
      if (!v) return;
      if (!plot.owned) {
        v.soil.setAlpha(0.4).setTint(0xb8d890);
        v.crop.setVisible(false);
        v.bubble.setVisible(false);
        v.label.setText(`🔒 ${price}`).setY(v.soil.y + 24).setDepth(v.soil.y).setVisible(true);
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
      const tier = getPack(plot.crop.packId).tier;
      v.crop.setTexture(stage === "ready" ? `crop-ready-${tier}` : `crop-${stage}`).setVisible(true);
      v.soil.setTint(stage === "ready" ? 0xffffff : 0xc9a27a); // đất ẩm khi cây đang lớn
      v.bubble.setVisible(stage === "ready");
      v.label.setText(timeLeft(plot.crop, now)).setVisible(stage !== "ready");
    });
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
      }
    }

    const mag = Math.min(1, Math.hypot(vx, vy));
    if (mag > 0.15) {
      const len = Math.hypot(vx, vy);
      this.player.setVelocity((vx / len) * SPEED * mag, (vy / len) * SPEED * mag);
      this.stepMs += delta;
      this.player.setTexture(Math.floor(this.stepMs / 160) % 2 ? "player1" : "player0");
      if (Math.abs(vx) > 0.2) this.player.setFlipX(vx < 0);
      // Kẹt vào tường khi đang tự đi → bỏ lệnh đi.
      if (this.walkTo && this.player.body!.blocked.none === false) this.walkTo = null;
    } else {
      this.player.setVelocity(0, 0).setTexture("player0");
    }
    this.player.setDepth(this.player.y + 24);

    // Tìm vật gần nhất trong tầm với để hiện nút hành động.
    let best: Target | null = null, bestD = REACH;
    for (const t of this.targets) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y + 18, t.x, t.y);
      if (d < bestD) { best = t; bestD = d; }
    }
    this.setFocus(best);

    if (!typing && (Phaser.Input.Keyboard.JustDown(k.space) || Phaser.Input.Keyboard.JustDown(k.e)) && best) {
      EventBus.emit("action", best.focus);
    }
  }
}
