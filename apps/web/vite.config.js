import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [react()],
	server: { host: '::', port: 3000 },
	resolve: {
		extensions: ['.jsx', '.js', '.tsx', '.ts', '.json'],
		alias: { '@': path.resolve(__dirname, './src') },
	},
	build: {
		outDir: '../../dist/apps/web',
		emptyOutDir: true,
		chunkSizeWarningLimit: 1200,
	},
});
