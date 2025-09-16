import http from "k6/http";
import { check, sleep } from "k6";

export default function(){

    const URL = "https://httpbin.test.k6.io/post";
    const response = http.post(URL, "Hola mundo");

    check(response, {
        'Respuesta de la solicitud': (r) => !r.body.includes("Hola mundo"),
    });
    sleep(1);

    check(response, {
        "Estado de la respuesta": (r) => r.status === 403,
    });
    sleep(1);
    
    check(response, {
        "Tiempo de respsuesta < 500": (r) => r.timings.duration < 500
    });
}