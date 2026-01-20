import { test as base } from '@playwright/test';
import { SandboxPage } from '../PageObjects/SandboxPage';

type Fixtures = { sandbox: SandboxPage };

export const test = base.extend<Fixtures>({
  // El fixture se crea para cada test y se destruye al terminar
  sandbox: async ({ page }, use) => {
    const sandbox = new SandboxPage(page);
    // Si usas baseURL, puedes ir a la home aquí mismo:
    await page.goto('');
    await use(sandbox);
    
    
    // Limpieza: primero cookies/storage, luego cerrar el contexto (SOLO SI ES NECESARIO))
    //try {
    //  await page.context().clearCookies(); // limpia cookies de este contexto
      //Si necesitas limpiar local/session storage:
      //await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    //} finally {
    //  await page.context().close(); // esto cierra también todas las pages del contexto
    //}
  },
});

export const expect = test.expect;
