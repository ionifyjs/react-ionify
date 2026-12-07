import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'IONIFY_');
  return {
    envPrefix: ['VITE_', 'IONIFY_'],
    resolve: { alias: { '@core': fileURLToPath(new URL('./core', import.meta.url)) } },
    define: {
      __APP_VERSION__: JSON.stringify('1.0.0'),
      __API_URL__: JSON.stringify(env.IONIFY_API_URL ?? 'https://api.example.com'),
      __APP_MODE__: JSON.stringify(mode),
    },
  };
});
