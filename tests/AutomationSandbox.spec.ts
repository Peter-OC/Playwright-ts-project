import { test, Browser, Page, expect } from '@playwright/test';

(async () => {
    let browser: Browser;
    let page: Page;

    let textoAEscribir = 'Esto aprendiendo Playwright'

    test.describe('Navegación en www.freerangetesters.com', () => {

        //Para hacer click
        test('Click en Botón ID Dinámico', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto(''); //La URL se puede colocar aqui si se usan varias URLs o si es la misma siempre en el playwright.config.ts donde se encuentra ahora
            })
        
            await test.step('Puedo hacer click en el botón con ID dinámico', async () => {
                //PRIMERA FORMA HE HACERLO
                await page.getByRole('button', { name: 'Hacé click para generar un ID dinámico y mostrar el elemento oculto' }).click();
                //SEGUNDA FORMA DE HACERLO
                const botonIDDinamico = page.getByRole('button', { name: 'Hacé click para generar un ID' });
                await botonIDDinamico.click({ force: true }); //el force : true es para cuando el click no acurre y se fuerza de esta forma
                // mas opciones son: 
                // hacer doble click con botonIDDinamico.dbclick();
                // hacer click derecho con botonIDDinamico.click({ button: 'right' });
                // pulsar tecla especial como shift, alt o control con botonIDDinamico.click({ modifiers:['shift']});
                // Y posicionar el mouse encima sin hacer click botonIDDinamico.hover();
                //-----------------------------------
                //Añadimos la validación o comprobación del texto que tiene que aparecer al pulsar el botón
                //En este caso el await es muy importante porque ajusta el tiempo de la comprobación a de la aparición del elemento web (simula una operación asíncrona)
                //Playwright espera por defecto 5 segundos, y para esta operación es suficiente
                await expect(page.getByText('OMG, aparezco después de 3 segundos de haber hecho click en el botón 👻.')).toBeVisible();
                
            })
            
        })

        // Para escribir en un input
        test('Lleno un campo de texto en automatizacion Sandbox', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto(''); //La URL se puede colocar aqui si se usan varias URLs o si es la misma siempre en el playwright.config.ts donde se encuentra ahora
            })

            await test.step('Puedo ingresar texto en el campo', async() => {
                //Añadimos la validación de si el campo es editable
                await expect(page.getByPlaceholder('Ingresá texto'), 'El campo de texto no admite edición').toBeEditable();
                await page.getByPlaceholder('Ingresá texto').fill('Esto aprendiendo Playwright');//esto escribe un texto harcodeado
                //para combertirlo en variable se añadiria arriba junto al resto de variable y 
                //se invocaria aqui y asi se podria cambiar en caso de usarse varias veces
                await page.getByPlaceholder('Ingresá texto').fill(textoAEscribir);
                //Añadimos la validación de si el texto introducido es correcto(prestar atención en inspeccionar si es un text o value)
                await expect(page.getByPlaceholder('Ingresá texto'), 'El campo de texto no admite edición').toHaveValue(textoAEscribir);
            })
        })

        //Para checks
        test('Puedo seleccionar y deseleccionar checkboxes', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto(''); //La URL se puede colocar aqui si se usan varias URLs o si es la misma siempre en el playwright.config.ts donde se encuentra ahora
            })

            await test.step('Puedo seleccionar el checkbox para Pasta', async() => {
                await page.getByLabel('Pasta 🍝').check(); // seleccionar
                //Añadimos una validación o aserción de que SI esta checked
                await expect(page.getByLabel('Pasta 🍝'), 'El check no estaba seleccionado').toBeChecked();

            })

            await test.step('Puedo deseleccionar el checkbox para Pasta', async() => {
                await page.getByLabel('Pasta 🍝').uncheck(); // deseleccionar
                //Añadimos una validación o aserción de que NO esta checked
                await expect(page.getByLabel('Pasta 🍝'), 'El check estaba seleccionado').not.toBeChecked();

            })
        })

        //Para radio-button
        test('Puedo seleccionar radio button', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })

            await test.step('Puedo seleccionar el radio button para No', async() => {
                await page.getByLabel('No').check(); //el radio button no permite uncheck
                //Añadimos la validación
                await expect (page.getByLabel('No'), 'El radio button No se seleccionó').toBeChecked();
            })
        })

        // Para menus desplegables o dropdown
        test('Puedo seleccionar un item del Dropdown', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })

            //Creamos un step que valida que la lista contiene los deportes esperados
            await test.step('Valido que la lista contiene los deportes esperados', async() => {
                //Primero creamos una lista
                const deportes = ['Fútbol','Tennis','Basketball']

                //Iteramos la lista
                for(let opcion of deportes){
                    //creamos una variable con un CSS locator($) con un condicional(atención a las tildes invetidas para activar el ${opcion})
                    const elemento = await page.$(`select#formBasicSelect > option:is(:text("${opcion}"))`)
                    if(elemento) {
                        console.log(`La opción '${opcion}'presente en la lista`);
                    } else {
                        throw new Error(`La opción '${opcion}'no existe en la lista`);
                    }
                }

            })

            await test.step('Selecciono un deporte del dropdown', async() => {
                await page.getByLabel('Dropdown').selectOption('Fútbol'); 
            })
        })
        // Para menus desplegables de otros tipos
        test('Puedo seleccionar un dia del Dropdown Dias de la Semana', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })

            await test.step('Selecciono un dia del dropdown', async() => {
                await page.getByRole('button', {name: 'Día de la semana'}).click(); 
                await page.getByRole('link', {name: 'Viernes'}).click(); 
            })
        })

        //Para subir archivos (Falla por no estar implementado en la web de prueba, pero esta bien)
        test('Subir archivos', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })

            await test.step('Agrego archivo para ser subidos', async() => {
                //Para subir 1
                await page.getByLabel('Upload file').setInputFiles('Archivo.pdf');

                //Para subir mas de 2 archivos, se hace una lista
                await page.getByLabel('Upload file').setInputFiles(['Archivo.pdf','Archivo2.pdf','Archivo3.pdf']);

                //Para borrar los archivos subidos dejamos la lista vacia
                await page.getByLabel('Upload file').setInputFiles([]);
            })

            
        })

        //Para hacer Drag and Drop (Falla por no estar implementado en la web de prueba, pero esta bien)
        test('Puedo hacer Drag and Drop de lementos', async({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })

            await test.step('Agrego archivo para ser subidos', async() => {
                await page.getByTestId('DragFrom').dragTo(page.getByTestId('DragTo'));

            })

            
        })

        //Validar una tabla estatica
        test('Valido la columna Nombres de la tabla estática', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async() => {
                await page.goto('');
            })
 
            await test.step('Puedo validar los elementos para la columna Nombre de la tabla estática', async () => {
                //Creamos una constante con los valores de la columna nombre formado por el CSS selector + el contructor que ubica los elementos, 
                //despues se añade una funcion elements que toma todos los elementos y de cada uno optiene el texto y los añade al array de la siguiente linea
                const valoresColumnaNombres = await page.$$eval('h2:has-text("Tabla estática") + table tbody tr td:nth-child(2)', elements => elements.map(element => element.textContent));
                const nombresEsperados = ['Messi', 'Ronaldo', 'Mbappe'];

                //Saca una screen y la adjunta aunque el caso pase.
                await test.info().attach('screenshot', {
                    body: await page.screenshot(),
                    contentType: 'image/png',
                })
                expect(valoresColumnaNombres).toEqual(nombresEsperados);
            })
 
        })

        //Validar una tabla dinámica
        test('Valido que todos los valores cambian en la tabla dinámica luego de un reload', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('');
            })
 
            await test.step('Valido que los valores cambiaron al hacer un reload a la web', async () => {
                //Creamos un arreglo con todos los valores de la tabla dinámica
                const valoresTablaDinamica = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresTablaDinamica);
 
                //Hacemos una recarga para que cambien los valores
                await page.reload();
 
                //Creamos un segundo arreglo con los valores luego de la recarga
                const valoresPostReload = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
                console.log(valoresPostReload);
 
                //Validamos que todos los valores cambiaron para cada celda.
                expect(valoresTablaDinamica).not.toEqual(valoresPostReload);
 
            })
 
 
        })

        //Validar un Popup (Los Popup autenticos suelen ser menos fecuentes que los falsos, tenerlo en cuenta)
        test('Validando dentro de un popup', async ({ page }) => {
            const popupPromise = page.waitForEvent('popup');

            await test.step('Dado que navego al sandbox', async () => {
                await page.goto('');
            })

            await test.step('Cuando hago click en el botón popup', async () => {
                await page.getByRole('button', { name: 'Mostrar popup' }).click();
            })
 
            await test.step('Puedo validad un elemento dentro del popup', async () => {
                const popup = await popupPromise;
                await popup.waitForLoadState();
                await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
                await page.getByRole('button', {name: 'Cerrar' }).click();
 
            })
 
 
        })

        //Validar un falso Popup
        test('Validando dentro de un falso popup', async ({ page }) => {
            await test.step('Dado que navego al sandbox', async () => {
                await page.goto('');
            })
 
            await test.step('Cuando hago click en el botón falso popup', async () => {
                await page.getByRole('button', { name: 'Mostrar popup' }).click();
            })
 
            await test.step('Puedo validar un elemento dentro del falso popup', async () => {
                await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
                await page.getByRole('button', { name: 'Cerrar' }).click();
 
            })
 
 
        })

        //Soft Assertions con Playwright
        //Sirve para fallar permitiendo que la ejecución continue (Se usa poco)
        test('Ejemplo de Soft Assertions', async ({ page }) => {
            await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
                await page.goto('');
            })
            await test.step('Valido que todos los elementos de los checkboxes son los correctos', async () => {
                await expect.soft(page.getByText('Pizza 🍕'), 'No se encontró el elemento Pizza 🍕').toBeVisible();
                await expect.soft(page.getByText('Hamburguesa 🍔'), 'No se encontró el elemento Hamburguesa 🍔').toBeVisible();
                await expect.soft(page.getByText('Pasta 🍝'), 'No se encontró el elemento Pasta 🍝').toBeVisible();
                await expect.soft(page.getByText('Helado 🍧'), 'No se encontró el elemento Helado 🍧').toBeVisible();
                await expect.soft(page.getByText('Torta 🍰'), 'No se encontró el elemento Torta 🍰').toBeVisible();
            })
 
        })

    })
})();

//MOSTRAR LA UI DE PLAYWRIGHT
//Si quieremos usar la interfaz de Playwright, muy util para ver en tiempo real las ejecuciones
//hay que escribir en la consola el comando "npx playwright test --ui" (sin las comillas)