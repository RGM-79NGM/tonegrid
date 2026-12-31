import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	// Keep rust errors visible(still need to see why this can be usefull).
	clearScreen: false,
	server: {
		port: 2501,
		// Ensure the app is served on port `2501` only. Without it vite can use
		// another port if `2501` is busy but Tauri won't find it because in
		// `tauri.conf.json` we specify that exact port.
		strictPort: true,
		watch: {
			ignored: ['**/src-tauri/**'],
		},
	},
});
