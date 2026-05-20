import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base: './' keeps the build portable for GitHub Pages even when served
// from a sub-path (e.g. username.github.io/repo-name/).
export default defineConfig({
    base: "./",
    plugins: [react()],
    server: {
        host: true,
        port: 5173,
    },
});
