/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        reportCompressedSize: false,
    },
    test: {
        globals: true,
        environment: 'jsdom',
        testTimeout: 30000,
        hookTimeout: 30000,
        poolOptions: {
            threads: {
                singleThread: true,
            },
        },
        fileParallelism: false,
        isolate: true,
        setupFiles: ['./tests/unit/setup.ts'],
        include: ['tests/unit/**/*.{test,spec}.{ts,tsx}', 'src/**/*.{test,spec}.{ts,tsx}'],
        exclude: ['tests/tier1/**', 'tests/tier2/**', 'tests/tier3/**', 'tests/tier4/**', 'node_modules/**'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
        },
    },
    server: {
        port: 4186,
        strictPort: true,
        host: true,
    },
});
