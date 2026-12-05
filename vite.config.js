import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'SPOONACULAR_')
  const apiKey = env.SPOONACULAR_API_KEY?.trim()

  if (command === 'serve' && !apiKey) {
    throw new Error(
      'SPOONACULAR_API_KEY assente: controlla .env.local nella cartella REACT.',
    )
  }

  return {
    plugins: [react()],

    server: {
      proxy: {
        '/api/spoonacular': {
          target: 'https://api.spoonacular.com',
          changeOrigin: true,

          headers: {
            'x-api-key': apiKey || '',
          },

          rewrite: (path) =>
            path.replace(/^\/api\/spoonacular/, ''),
        },
      },
    },
  }
})