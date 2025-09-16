
1. Un error común es confundir las pruebas de rendimiento con las pruebas de carga
2. Las pruebas de carga son una sub práctica de las pruebas de rendimiento.

# Pruebas de Rendimiento y Pruebas de Carga

1. Las pruebas de rendimiento evalúan el funcionamiento global de un sistema, considerando aspectos como escalabilidad, elasticidad, disponibilidad, confiabilidad, resistencia y latencia.

2. Las pruebas de carga son un tipo específico de prueba de rendimiento. No todas las pruebas de rendimiento involucran pruebas de carga.

# Enfoque de las Pruebas de Carga

1. Las pruebas de carga se centran en verificar y validar el rendimiento de una aplicación cuando se somete a un volumen significativo de tareas para procesar.
2. Implica simular situaciones de carga real en la aplicación.

# Automatización de las Pruebas de Carga

1. Aunque se pueden realizar algunas pruebas de carga de manera manual, la mayoría de los equipos optan por escribir Scripts de pruebas automatizados.

2. Estos Scripts simulan la interacción de usuarios reales con la aplicación.

# Parámetros de Prueba

**Al escribir scripts de prueba de carga, debe considerar muchos factores más allá de la gran cantidad de cargar a generar.**

- **Virtual Users:** Un VU es un sub-proceso que se ejecuta simultáneamente.
- **Iterations:** El número total de repeticiones del script por los VU.
- **Throughput:** Cuanta carga genera la prueba a lo largo del tiempo VU\*segundo (cuantos mensajes se mandan por segundo).
- **User Flow:** Las acciones que lleva a cabo el script, la ruta el usuario a través de la aplicación.
- **Load Profile:** La forma del tráfico generado por las pruebas a lo largo del tiempo
- **Duration:** El tiempo que lleva ejecutar la prueba completa y todas sus etapas.

# Como Simular Carga

Pruebas basadas en protocolos:

1. Pruebas de API dirigidas de uno o más componentes de aplicación.
2. Pruebas de extremo a extremo o más realistas que simulan el flujo de tráfico a través de todo el sistema, pasando por múltiples componentes.

Pruebas basadas en Navegador:

1. Simulan la interacción de los usuarios con la interfaz de usuario de la aplicación.
2. Automatizan acciones como hacer click, escribir en formularios y otras actividades de usuarios reales.
3. Suelen implicar pruebas de extremo a extremo.

Pruebas de carga híbrida:

1. Es una combinación de pruebas basadas en protocolos y basadas en el navegador.

----------------------------------------

# Descripción de un proceso de carga Load Testing


## 1. Planificación de pruebas de carga

- Se establece el enfoque y el alcance de las pruebas de carga, definiendo los objetivos y los escenarios de prueba.

## 2. Scripting de una prueba de carga

- Se crean los scripsts que simulan la carga y el comportamiento de los usuarios en la aplicación bajo diferentes condiciones.

## 3. Ejecución de pruebas de carga

- Se ejecutan los scripts para evaluar el rendimiento y la capacidad de la aplicación bajo carga simulada.

## 4. Análisis de los resultados

- Se interpretan los datos recopilados durante las pruebas para identificar cuellos de botella, problemas de rendimiento y áreas de mejora.

-----------------------

# Pruebas de Carga Continua

- Agregue scripts de prueba de carga a un repositorio controlado por versiones
- Incorporar pruebas de carga en una canalización CI/CD
- Automatizar informes
- Configurar notificaciones para pruebas fallidas
- Configure un marco repetible para ejecutar pruebas de carga, uno vinculado con cambios de código o ciclos de lanzamiento.
- Capture los resultados de las pruebas en una base de datos para ver las tendencias históricas.
















































































































