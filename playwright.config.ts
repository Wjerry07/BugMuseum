import { defineConfig } from "@playwright/test";
export default defineConfig({
  webServer: {
    command: "npx vite preview --port 4198 --strictPort --host 127.0.0.1",
    url: "http://127.0.0.1:4198",
    timeout: 15000,
  },
  use: {
    baseURL: "http://127.0.0.1:4198",
    channel: process.env.BROWSER_CHANNEL || "chrome",
  },
  workers: 1,
  timeout: 15000,
});
