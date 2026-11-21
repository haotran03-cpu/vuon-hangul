import { useSyncExternalStore } from "react";
import { newGame, type SaveData } from "./gameState";

// Một "kho trạng thái" tí hon, dùng chung cho React và Phaser.
// Quy tắc: không sửa state trực tiếp, luôn tạo object mới qua setState.

type Listener = () => void;

let state: SaveData = newGame();
let onSave: (s: SaveData) => void = () => {};
const listeners = new Set<Listener>();

export function initStore(data: SaveData, save: (s: SaveData) => void) {
  state = data;
  onSave = save;
  listeners.forEach(l => l());
}

export const getState = () => state;

export function setState(next: SaveData) {
  state = next;
  listeners.forEach(l => l());
  onSave(state);
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

// Hook cho React: component tự vẽ lại khi state đổi.
export function useGame(): SaveData {
  return useSyncExternalStore(subscribe, getState);
}
