// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  // ⚡ OTIMIZAÇÕES DE PERFORMANCE
  server: {
    // Pré-bundle das dependências pesadas
    warmup: {
      clientFiles: [
        './src/App.tsx',
        './src/components/screens/LoginScreen/index.tsx',
      ],
    },
  },
  
  // ⚡ Otimiza dependências
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'lucide-react',
      // Adicione outras libs pesadas aqui
    ],
    // Força pré-bundle no startup
    force: false,
  },
  
  // ⚡ Build otimizado
  build: {
    // Divide o bundle em chunks menores
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-ui': ['lucide-react'],
        },
      },
    },
    // Reduz tamanho
    minify: 'esbuild',
    target: 'esnext',
  },
  
  // ⚡ Desativa source maps em dev (mais rápido)
  css: {
    devSourcemap: false,
  },
});