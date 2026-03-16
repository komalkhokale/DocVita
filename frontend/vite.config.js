import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  theme:{
  colors:{
    'primary': "#5f6FFF"
  }
  },
  plugins: [react(), tailwindcss()],
  server:{port: 5173}
});
