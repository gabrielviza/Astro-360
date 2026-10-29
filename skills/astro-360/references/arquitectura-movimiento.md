# Arquitectura y movimiento

## Organización

Punto de partida adaptable: `src/data/` para narrativa, `src/components/` para piezas semánticas, `src/pages/` para rutas, `src/styles/` para tokens y responsive, `src/scripts/` para controladores y escena. Respeta una estructura existente que cumpla esas funciones.

Importa controladores desde scripts procesados por Astro; evita `is:inline` para imports npm que requieren resolución. El HTML estático puede tener interacción completa. Backend e islas con frameworks responden a necesidades adicionales.

Cada controlador debería devolver una función de limpieza. Si hay navegación cliente, integra inicio y limpieza en su ciclo; no dependas de una recarga completa. Consulta los eventos vigentes de Astro antes de implementarlos.

## Reloj y ciclo de vida

Cuando Lenis y GSAP coexisten, conecta `lenis.on('scroll', ScrollTrigger.update)` y llama `lenis.raf(time * 1000)` desde el ticker GSAP. El ticker proporciona segundos; Lenis recibe milisegundos. No combines esto con `autoRaf: true` ni otro RAF para la misma experiencia. Three.js puede compartir el ticker.

Conserva referencias de callbacks para retirarlos. Destruye Lenis, contextos GSAP, triggers propios, texto dividido, observers y listeners. No mates triggers de componentes ajenos. Revisa efectos sobre otras animaciones antes de cambiar ajustes globales del ticker.

## Coreografía por scroll

Registra disparador, inicio, estados intermedios, final y reversa. Explica qué se fija y por qué; ajusta distancia al contenido y espacio disponible. En una timeline con scrub, las duraciones reparten el recorrido y no son segundos autónomos.

Calcula medidas dependientes del viewport mediante funciones. Refresca después de cambiar fuentes, imágenes o layout. Construye pins en orden de documento y usa contextos o matchMedia para revertir estilos y espaciadores al cruzar breakpoints.

En móvil o ventanas bajas, prioriza flujo vertical y texto visible. Pausar o reducir movimiento restaura el documento completo; reactivar no duplica pins ni oculta contenido.

## Three.js

Carga el módulo por separado cuando mejore el arranque. Observa el contenedor con ResizeObserver, actualiza cámara y limita DPR según mediciones. Evita render continuo fuera del viewport o con la pestaña oculta; una escena estática puede renderizar bajo demanda.

Ante fallo de WebGL, modelo o contexto, conserva una imagen o galería HTML. Si se desmonta durante una carga asíncrona, descarta su resultado y libera recursos tardíos. Libera geometrías, materiales, texturas propias, renderer y listeners; preserva recursos compartidos que sigan en uso.

Para GLB, confirma origen, escala, orientación, materiales y compresión antes de configurar loaders. No inventes la licencia. Verifica encuadre y cambio de material en el modelo real, no solo en los botones.

## Comprobaciones observables

- Entrar, salir y volver a una ruta no multiplica callbacks ni canvas.
- Pausar, reactivar y cambiar de breakpoint no duplica pins.
- Teclado y controles visibles permiten las acciones del arrastre.
- Sin WebGL o con movimiento reducido se conserva el contenido útil.
- Móvil y viewport ancho/bajo mantienen texto y acciones visibles.

Fuentes: [Astro scripts](https://docs.astro.build/en/guides/client-side-scripts/), [Lenis](https://github.com/darkroomengineering/lenis), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Three.js: limpieza](https://threejs.org/manual/en/cleanup.html). Revalida APIs para las versiones instaladas.
