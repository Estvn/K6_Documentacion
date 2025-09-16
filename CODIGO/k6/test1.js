import {browser} from 'k6/browser'; // Usa un browser interno para probar la web como la ve un usuario
import { check } from 'k6'; // Agrega checks en el script para validar si ha pasado o no el check
import { sleep } from 'k6'; // Poner a dormir el script unos segundos y esperar que cargue

const appURL = 'https://www.albertcoronado.com/';

export const options = {
    scenarios: {
        ui: {
            executor: 'shared-iterations',
            options : {
                browser: {
                    type: 'chromium',
                },
            },
        },
    },
    thresholds: {
        checks: ["rate==1.0"]
    }
}

// Tenemos que compartir una función
// Esta es la función principal usada en nuestro Script
export default async function(){

    const page = await browser.newPage(); // Inicia la página que se usa

    try{
        
        // Dirigierse a la página y tomar captura
        await page.goto(appURL); // Dirigirse a esta dirección
        await page.waitForLoadState("load"); // Espera que el estado de la página sea "cargado"
        await page.screenshot({path: './app/screenshots/web1.png'});
        
        // Esperar la página y validar que un elemento con ID existe, y tomar captura
        await sleep(0.25);
        check(page, {
            'Posts Home Visibles': p => p.locator('#home-articulos').isVisible(),
        });

        await page.screenshot({path: './app/screenshots/web2.png'});

        const archiveLink = page.locator('a[href="/search/all/"]:first-child');
        await archiveLink.click();
        await sleep(0.25);
        check(page, {
            'Archive Page Visible': p => p.locator('.postlist:first-child').isVisible(),
        });
        await page.screenshot({path: './app/screenshots/web3.png'});

        const buscar = page.locator('input[type=text].searchbox');
        await buscar.fill("Python");
        await buscar.press('Enter');
        await sleep(0.25);
        const searchCounts = await page.evaluate(() => {
            return document.querySelectorAll(".postlist").length;
        });
        console.log("searchCounts " + searchCounts);
        check(page, {
            'Ecnontrado Python': p => ( searchCounts > 0 ),
        });
        await page.screenshot({path: './app/screenshots/web4.png'});

    }finally{
        await page.close();
    }
}

