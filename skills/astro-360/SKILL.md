---
name: astro-360
description: Crea y amplía webs en Astro con narrativa visual, dirección editorial y animación por scroll; integra GSAP, Lenis, SVG o Three.js según el proyecto. Úsala también para incorporar técnicas y ejemplos a Astro-360. Conserva el stack existente y la intensidad visual solicitada.
metadata:
  version: "1.0.0"
---

# Astro-360

Transforma un brief o una referencia en una web con identidad, historia y acciones funcionales. Evoluciona desde los estudios Inmersiva, editorial por nichos, portfolio 3D y DrawSVG. «360» expresa un método completo y ampliable; no exige 3D ni una estética oscura.

## Elegir el trabajo

- **Crear o mejorar una web:** inspecciona el proyecto, sus instrucciones y dependencias; define visitante, objetivo, mensaje, contenido disponible y acción final. Conserva el stack salvo migración solicitada.
- **Adaptar referencias o nichos:** lee [dirección editorial](references/editorial-nichos.md). Distingue observación, interpretación y aspectos no verificados.
- **Añadir scroll o 3D:** lee [arquitectura y movimiento](references/arquitectura-movimiento.md) para las tecnologías elegidas.
- **Portfolio interactivo o SVG por scroll:** lee [portfolio y DrawSVG](references/portfolio-drawsvg.md).
- **Actualizar la habilidad:** lee [evolución](references/evolucion.md). Edita la fuente versionada, sin crear copias divergentes.

## Método de creación

1. Traduce el objetivo en curiosidad, explicación, evidencia y acción. Ajusta el recorrido al contenido; evita secciones de relleno.
2. Define composición, tipografía, tokens y recursos antes de coreografiar. Usa datos reales o identifica las demos. No atribuyas a una marca fotografías, clientes ni resultados ajenos.
3. Separa datos, componentes `.astro`, estilos y controladores TypeScript. El frontmatter prepara HTML; la interacción cliente vive en scripts procesados. React no es requisito para GSAP o Three.js.
4. Elige CSS para estados simples, GSAP para secuencias, ScrollTrigger para scroll, Lenis cuando aporte suavizado y Three.js cuando aporte volumen o shaders. Si se pidió movimiento protagonista, no lo reduzcas a entradas genéricas. Una captura estática no prueba fidelidad de animación.
5. Implementa contenido legible desde HTML, acciones reales y estados de error. Una intro, modelo o textura no debe bloquear toda la página. Distingue interactividad cliente de necesidades de servidor, CMS o transacciones.
6. Verifica comportamiento y documenta dónde editar contenido, estilos y movimiento. Declara los límites de lo probado.

## Reglas transversales

- Comparte un reloj entre Lenis, GSAP y Three.js cuando coexistan. Centraliza montaje y desmontaje; evita listeners, pins o instancias duplicadas tras navegar o cambiar de breakpoint.
- Pausa manual y `prefers-reduced-motion` restauran lectura y acciones: elimina scroll suavizado, fijaciones y movimiento continuo. Mantén una alternativa HTML si falla WebGL.
- Ajusta las escenas al ancho y alto disponibles. Un pin de escritorio no se traslada automáticamente al móvil.
- Usa labels, foco visible, teclado y estados accesibles. Los controles deben cambiar realmente color, material, forma o velocidad. En diálogos, comprueba Escape y retorno del foco.
- Registra procedencia de imágenes, fuentes y modelos. No copies bundles ajenos ni deduzcas tecnología solo por apariencia.
- Verifica APIs y compatibilidad en documentación oficial. Las constantes y versiones de casos anteriores son evidencia histórica, no valores universales.

## Verificación y entrega

Ejecuta build y tipos según los comandos disponibles; conserva lockfile y requisitos del entorno. En navegador, revisa escritorio, móvil, anclas, controles, teclado, avance/retroceso del scroll, pausa/reactivación y movimiento reducido. Para 3D, añade fallback, carga fallida y salida del viewport. Un build correcto no demuestra que la interacción funcione.

Revisa título, descripción, encabezados, alternativas de imágenes y destinos de CTA. No inventes dominio, canonical, datos estructurados ni métricas. Optimiza recursos a partir de tamaño y rendimiento observados.

Para workshop, añade ejercicios progresivos, instrucciones y paquete sin dependencias instaladas, secretos ni metadatos privados de hosting. Publica dentro del alcance solicitado. Entrega resultado, archivos de edición y comprobaciones realizadas o pendientes.
