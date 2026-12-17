import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE PATH
// "/" works for Docker and for a GitHub "user site" repository
// named Nigamm673.github.io (URL: https://nigamm673.github.io/).
// If the site is ever moved to a repository called e.g. "portfolio",
// build with: VITE_BASE=/portfolio/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    // Split big libraries into their own files so browsers can cache them separately.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
          ],
        },
      },
    },
  },
})
