import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Served at https://norin-web.github.io/Gettingoutv5/ until a custom domain is attached.
  // When attaching a custom domain, switch base to "/" and add public/CNAME in the same commit.
  base: "/Gettingoutv5/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
