import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import { Root } from "./Root";
import { EventBus } from "./game/EventBus";

// Chỉ dùng khi chạy test tự động (thêm ?test vào URL): cho phép script gửi hành động vào game.
if (new URLSearchParams(location.search).has("test")) (window as unknown as { __bus: typeof EventBus }).__bus = EventBus;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
