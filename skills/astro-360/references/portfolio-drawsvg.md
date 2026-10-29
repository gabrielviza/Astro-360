# Portfolio y DrawSVG

## Portfolio interactivo

El estudio local inspirado en Ilya Madzichynau separó carrusel WebGL, ampliación deformable, títulos de puntos, tarjetas con perspectiva, diálogos y cubos tipográficos. Son implementaciones propias con diferencias documentadas, no una réplica exacta.

Decide qué informa cada sistema. El carrusel debe permitir teclado y controles visibles además de arrastre. Conserva galería HTML sin WebGL. La apertura de un proyecto lleva a contenido útil y devuelve el foco al cerrar.

Compara centro, extremos, arrastre rápido, apertura y retorno. Igualar una constante histórica no reproduce la sensación visual. En móvil revisa lectura, tamaño y coste del render; simplifica cuando sea necesario.

## SVG dibujado por scroll

Usa SVG inline con título y descripción; el arte completo es visible antes de activar JavaScript. Para líneas, prepara `fill="none"`, `stroke` y grupos por etapas. Prefiere un subtrazado por path animado. Las guías estáticas pueden ayudar a entender el proceso.

Registra DrawSVGPlugin y ScrollTrigger del paquete instalado. Dentro del contexto de animación, parte de `drawSVG: '0%'` y lleva los grupos a `drawSVG: '100%'` en una timeline con scrub. El scroll dibuja y retroceder deshace. Usa easing lineal cuando el progreso deba corresponder directamente al recorrido.

La punta puede usar `getPointAtLength(longitud * progreso)`. Su progreso comparte inicio, duración y easing con el trazo; recalcula longitud cuando cambie la geometría. Dibujar desde el centro necesita dos puntas o ninguna. No agregues MotionPath solo para este caso.

La demo local compone marco, contenido, conexión y chispa. El pin depende de la altura disponible; su umbral no es regla universal. El módulo utiliza el ciclo de vida existente, sin otro Lenis ni RAF. Pausar o desmontar revierte timeline, estilos y espacio de pin; muestra el dibujo completo y restablece etiquetas.

No anuncies porcentaje a cada frame mediante aria-live. Usa etapas cuando aporten orientación. Si existe descarga, conserva su SVG sincronizado con el inline.

## Validar y transferir

Comprueba avance/reversa, resize, pausa/reactivación, movimiento reducido y lectura estática. La punta coincide con el extremo en estados intermedios y la descarga contiene el SVG actual.

Ejercicio: convertir el dibujo de interfaz en un plano arquitectónico o un proceso de compra, conservando etapas y lectura sin movimiento.

Fuentes: [DrawSVGPlugin](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/) y [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Una nueva implementación necesita sus propias pruebas.
