import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dns from 'node:dns'

// Forces Node.js to use IPv4 instead of timing out on IPv6
dns.setDefaultResultOrder('ipv4first');
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{
      '/api':{
        target:'https://openlibrary.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/,''),
        headers: {
          'User-Agent': 'MyBookStoreApp/1.0 (student-project@example.com)',
        },
      },
    },
  },
})
