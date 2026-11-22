import { useEffect, useRef } from "react";
import Phaser from "phaser";
import { FarmScene } from "./FarmScene";
import { JumpScene } from "./JumpScene";

export function PhaserGame() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: hostRef.current!,
      backgroundColor: "#6abe30",
      pixelArt: true,                                   // giữ nét pixel khi phóng to
      scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
      physics: { default: "arcade", arcade: { debug: false } },     // bước vật lý cố định 1/60 s, tự chạy bù khi máy chậm → không rơi xuyên đất
      input: { windowEvents: false },                   // chặn cú bấm "xuyên" từ popup xuống ruộng
      fps: { smoothStep: false },                       // dùng đúng thời gian thật giữa 2 khung hình (máy yếu không bị "quay chậm")
      scene: [FarmScene, JumpScene],
    });
    // Chỉ khi test tự động (?test): cho script đọc trạng thái game.
    if (new URLSearchParams(location.search).has("test")) (window as unknown as { __game: Phaser.Game }).__game = game;
    return () => game.destroy(true);
  }, []);

  return <div ref={hostRef} className="phaser-host" />;
}
