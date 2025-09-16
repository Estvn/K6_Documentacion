
 - Para tener una visión completa del rendimiento se debe probar el BE y FE:

# Pruebas de Rendimiento de Interfaz

- Verificar como y cuando aparecen los elementos de la página.
- Se ocupa de la experiencia del usuario final.

- Estas pruebas identifican los problemas a nivel micro, no exponen problemas de arquitectura.
- Las pruebas de rendimiento de FE tiene métricas distintas a las de BE

- Las pruebas de rendimiento de FE prueban por ejemplo:
	- Si las páginas de la aplicación están optimizadas para mostrarse rápidamente en la pantalla de un usuario.
	- El tiempo que tarda un usuario en interactuar con los elementos de la interfaz de usuario de la aplicación.

- Solo se puede hacer pruebas de rendimiento de FE cuando la interfaz ya está integrada.

## ¿Por qué no son suficientes las pruebas de rendimiento en FE?

- No proporcionan información sobre los componentes de BE
- Puede darnos una falsa confianza si se incrementa los tiempos de respuesta de FE los de BE pueden incrementarse mucho más con el número de usuarios simultáneos.

# Pruebas de Rendimiento de BE

Nos permiten verificar:

- **Escalabilidad.** ¿Puede el sistema ajustarse a niveles de demanda en constante aumento?
- **Elasticidad.** ¿Puede el sistema convservar recursos durante periodos de menor demanda?
- **Disponibilidad.** ¿Cuál es el tiempo de actividad de cada uno de los componentes del sistema?
- **Confiabilidad.** ¿El sistema responde consistentemente en diferentes condiciones?
- **Resiliencia.** ¿Puede el sistema resistir con gracia a eventos inesperados?
- **Latencia.** ¿Qué tan rápido procesa y responde el sistema a las solicitudes?

- Las pruebas de BE son generalmente más baratas y pueden probarse con carga elevada.

Desventajas o preocupaciones de las pruebas de rendimiento de BE son:

- Son pruebas a nivel de protocolo y no se interactúan con los elementos de la página web.

# Cual es el Enfoque de K6

- K6 está enfocado para realizar pruebas de rendimiento a nivel de BE.


















