
# Prueba muy simple

```
import http from 'k6/http';

export default function(){
	const URL = "https://httpbin.test.k6.io/post";
	const response = http.post(url, "Hola mundo");
}
```

```
k6 run test.js
```

# Usar K6 desde la consola

```
k6 --help
```

- --vus establece el número de usuarios virtuales:

**Un ejemplo usando VUS**

```
k6 run test.js --vus 10 --duration 30s
```

- --duration establece la duración de la prueba.

```
k6 run test.js --duration 10m
```

**Comando para indicar la cantidad de iteraciones en el test:**

```
k6 run test -i 3
```

## Variable de entorno definida en la CLI

Código:

```
import http from 'k6/http';

const hostname = `http://${__ENV.DOMAIN}`;

export default function(){
	const response = http.post(hostname, "Hola mundo");
}
```

Comando:

```
k6 run variables.js -e DOMAIN=test.k6.io
```

> [!NOTE]
> - Estos scripts de Test tienen que ser lo más parametrizados posibles.
> - Si son modificables, pueden ser reutilizables para probar otros servicios.












