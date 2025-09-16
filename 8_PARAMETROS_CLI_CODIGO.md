
```
import http from "k6/http";
import { sleep } from "k6";

// Nos permite configurar los parámetros de CLI
export let options = {
	vus: 10,
	duration: "5m",
	iterations: 40,
}

export default function(){
	http.get('https://jsonplaceholder.typicode.com/posts');
	sleep(1);
}
```

> [!NOTE]
> Para saber que parámetros agregar en sus pruebas necesita datos de comparación.


