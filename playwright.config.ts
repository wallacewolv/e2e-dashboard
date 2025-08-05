import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'https://port-ww-dev-react.vercel.app/#',
    headless: true, // Deixe false para ver o browser durante o teste no UI
    viewport: { width: 1280, height: 720 },

    screenshot: 'on', // tira screenshot após cada teste
    video: 'on', // grava vídeo de cada teste
    trace: 'on-first-retry', // gera trace para a primeira tentativa (útil para depurar)
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
