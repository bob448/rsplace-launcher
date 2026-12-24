import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve",
    },
    server: {
        proxy: {
            "/roblox/apis": {
                target: "https://apis.roblox.com",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/roblox\/apis/, ""),
            },
            "/roblox/develop": {
                target: "https://develop.roblox.com",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/roblox\/develop/, ""),
            },
            "/roblox/thumbnails": {
                target: "https://thumbnails.roblox.com",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/roblox\/thumbnails/, ""),
            },
            "/roblox/games": {
                target: "https://games.roblox.com",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/roblox\/games/, ""),
            },
        },
    },
    plugins: [react()],
});
