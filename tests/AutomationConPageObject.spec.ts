//Este documento es exactamente igual que el AutomationSandbox.spec.ts pero implementando el Page Object model
//Es un modelo de trabajo mas ordenado y eficiente, Cypress y Selenium tambien lo usan y es la manera más corracta de trabajar
//Ademas no precisa encapsular los test dentro de (async () => { .... }) lo cual no corta el runner y los test se ejecutan con más eficiencia

//SE EXPLICAN DOS FORMA DE HACERLO HAY QUE COMENTAR UNO DE LOS DOS BLOQUES DE CODIGO PARA PROBARLOS INDIVIDUALMENTE

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//
// Aqui tenemos la primera forma de hacerlo: En este patrón, declaras una variable let sandbox: SandboxPage; en el describe y la inicializas una sola vez por test en beforeEach.
// Ventaja: sencillo y explícito.
// Nota: Se crea una sola instancia por test (que es lo recomendable). No necesitas escribir new SandboxPage(page) dentro de cada step.
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//

import { test, Browser, Page, expect } from '@playwright/test';

//En esta línea importamos el Page Object relacionado con estas pruebas que hemos creado en la carpeta PageObjects
import { SandboxPage } from './PageObjects/SandboxPage';

   test.describe('Acciones en el Automation Sandbox', () => {

        let sandbox: SandboxPage;
        let page: Page;

        //Aqui añadiremos los tipicos before y after
        test.beforeAll(async ({ browser }) => {
            page = await browser.newPage();
        })

        test.afterAll(async () => {
            await page.close();
        })
        
            
        test.beforeEach('Dado que navego al Sandbox de Automation de Free Range Testers', async ({ page }) => {
            await page.goto('');
            sandbox = new SandboxPage(page);
        });
 
        test('Puedo seleccionar y deseleccionar un checkbox en el @Sandbox', async ({ page }) => {

            await test.step('Puedo seleccionar el checkbox para Pasta', async () => {

                await sandbox.checkPasta();
                await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').toBeChecked();
 
            })
 
            await test.step('Puedo deseleccionar el checkbox Pasta', async () => {

                await sandbox.uncheckPasta();
                await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').not.toBeChecked();
            })
 
        })
 
 
    }) 

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//
// Aqui tenemos la segunda forma de hacerlo y la RECOMENDADA: En este patrón, se crea un fixture con test.extend puedes inyectar tu SandboxPage como un argumento más en los tests, igual que page.
// Y aqui en el spec creamos el codigo como a continuación
// Ventajas del fixture:
//    Inyectas sandbox directamente en la firma del test: ({ sandbox }).
//    Escala muy bien si añades más Page Objects (home, login, etc.).
//    Evita boilerplate(Codigo repetido) y mantiene los tests súper limpios.
//    No es necesario invocar la URL ya que la incluye el fixtue
//    El fixture hace la navegación y crea la instancia, no necesitas beforeEach.
// Si hay otro setup por test que no está dentro del fixture (cookies, mocks, estado específico, seed de datos), entonces sí puedes seguir usando beforeEach para eso.
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//   

//esta linea se comenta para no dar conflicto con los import de modo anterior
import { test, expect } from './Fixtures/fixtures';


// este test marca error porque se repite arriba
test('Puedo seleccionar y deseleccionar un checkbox en el @Sandbox', async ({ sandbox }) => {
    await test.step('Puedo seleccionar el checkbox para Pasta', async () => {

        await sandbox.checkPasta();
        await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').toBeChecked();
    });

    await test.step('Puedo deseleccionar el checkbox Pasta', async () => {

        await sandbox.uncheckPasta();
        await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').not.toBeChecked();
    });
});


//Volver a revisar el video 79 Mejores Practicas


 
























