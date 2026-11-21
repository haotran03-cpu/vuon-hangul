import { useEffect, useRef } from "react";
import Phaser from "phaser";
import { FarmScene } from "./FarmScene";

export function PhaserGame() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: hostRef.current!,
      backgroundColor: "#6abe30",
      pixelArt: true,                                   // giữ nét pixel khi phóng to
      scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
      physics: { default: "arcade", arcade: { debug: false } },
      input: { windowEvents: false },                   // chặn cú bấm "xuyên" từ popup xuống ruộng
      scene: [FarmScene],
    });
    return () => game.destroy(true);
  }, []);

  return <div ref={hostRef} className="phaser-host" />;
}
