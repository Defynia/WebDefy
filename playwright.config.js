import { defineConfig, devices } from '@playwright/test';

// Pruebas de la sección 9 del plan, en escritorio y en celular, contra la compilación (astro preview).
// PUBLIC_CLARITY_ID de prueba: activa el aviso de cookies; las peticiones a clarity.ms se interceptan en las pruebas.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4329' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // Insignias de prueba (tests/insignias, sin la de HPE Aruba): la compilación las da por existentes con CERTS_DIR
    // y se copian a dist/certificaciones para que el servidor las entregue.
    command: `npm run build && node -e "require('fs').cpSync('tests/insignias', 'dist/certificaciones', { recursive: true })" && npm run preview -- --port 4329`,
    url: 'http://localhost:4329',
    env: { PUBLIC_CLARITY_ID: 'prueba', CERTS_DIR: 'tests/insignias' },
    timeout: 180_000,
    reuseExistingServer: false,
  },
});
