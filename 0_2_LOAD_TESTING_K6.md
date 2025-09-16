
- Es una herramienta que permite hacer gran cantidad de Tests de FrontEnd, estrés, integración, monitoreo para tener la seguridad de lo que tenemos desplegado está funcionando correctamente, etc.

# K6

- No permite crear Tests usando Javascript.

# Ejecutar primer Test

Este código entra a la página principal y toma una captura de pantalla
Código simple:

```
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

	await page.goto(appURL); // Dirigirse a esta dirección

	await page.waitForLoadState("load"); // Espera que el estado de la página sea "cargado"

	await page.screenshot({path: './app/screenshots/web1.png'});

	}finally{
		await page.close();
	}
}
```

Comando para ejecutar K6 dentro de un contenedor de Docker

```
docker run --rm -v .:/app grafana/k6:latest-with-browser run /app/test1.js
```

```
mkdir screenshots
chmod 777 screenshots
```

```
sudo eog web1.png
```

# Ejemplo 2

- En este código se espera que la página cargue y toma una carptura
- Luego, el codigo para 0.25 segundos debe cumplir un check donde busca un elemento HTML con un ID y toma captura cuando el código continúa.

```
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
await page.goto(appURL); // Dirigirse a esta dirección
await page.waitForLoadState("load"); // Espera que el estado de la página sea "cargado"
await page.screenshot({path: './app/screenshots/web1.png'});
await sleep(0.25);
check(page, {
'Posts Home Visibles': p => p.locator('#home-articulos').isVisible(),
});

await page.screenshot({path: './app/screenshots/web2.png'});

}finally{
await page.close();
}
}
```

# COMANDOS DE EJECUCIÓN

Mostrando los datos en formado JSON:

```
k6 run --out json test1.js
```

Este comando guarda el JSON en un archivo:

```
k6 run --out json="./app/jsons/out.json" test1.js
```

> [!NOTE]
> Los resultados de los tests se pueden importar a varios tipos de archivos.












