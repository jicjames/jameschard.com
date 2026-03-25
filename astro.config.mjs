// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { loadEnv } from "vite";
const { SECRET_ALLOWED_HOST } = loadEnv("development", process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  server: {
    host: "127.0.0.1",
    allowedHosts: [SECRET_ALLOWED_HOST],
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "VT100",
      cssVariable: "--font-vt-100",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/vt100-regular.otf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Glass-TTY",
      cssVariable: "--font-glass-tty",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Glass_TTY_VT220.ttf"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
    },
  ],
});
