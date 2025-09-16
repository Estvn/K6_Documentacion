import http from 'k6/http';
import { check } from 'k6';

export default function(){

    const URL = "https://httpbin.test.k6.io/post";
    const response = http.post(URL, "Hola mundo");
    console.log(response);

    check(response, {
        'Respuesta de la solicitud': (r) => !r.body.includes("Hola mundo"),
        "Estado de la respuesta": (r) => r.status === 403,
        "Tiempo de respsuesta < 500": (r) => r.timings.duration < 500
    });
}