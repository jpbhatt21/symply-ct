import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
		rollupOptions: {
			output: {
				format: "iife", // Force the IIFE wrapper
				name: "symplyCT", // Required for 'iife' to avoid errors
			},
		},
	}
})
