import { defineConfig } from '@ionify/ionify';

export default defineConfig({
  entry: '/src/main.tsx',
  resolve: {
    alias: {
      '@core': '/core'
    },
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
    conditions: ['import', 'module', 'browser', 'default'],
    mainFields: ['module', 'jsnext:main', 'jsnext', 'main']
  },
  optimizeDeps: {
    include: ['lodash', '@radix-ui/react-dialog'],
    sharedChunks: 'auto',
    packSlimming: 'auto',
    vendorPacks: 'auto'
  },
  define: {
    __APP_VERSION__: JSON.stringify('1.0.0'),
    __API_URL__: JSON.stringify('https://api.example.com')
  }
});
