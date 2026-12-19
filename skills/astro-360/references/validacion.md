# Validación de entrega

Escala las comprobaciones al cambio. Para una web completa cubre todas las áreas pertinentes; para un ajuste pequeño comprueba la ruta modificada y sus dependencias. Usa herramientas disponibles y declara las que no pudiste ejecutar.

| Área | Evidencia esperada |
| --- | --- |
| Compilación | Build de producción correcto con el gestor y scripts del proyecto; chequeo de tipos/Astro y lint si están configurados. |
| Diseño | Inspección de páginas representativas en móvil y escritorio frente a referencias; sin desbordamientos, texto truncado ni activos rotos. |
| Interacción | Navegación, menús, CTA y funciones principales operativas; formularios con casos válidos, inválidos y error del servicio. |
| Accesibilidad | Teclado, foco, etiquetas, contraste y movimiento reducido; evaluación automatizada si existe y revisión manual de lo relevante. |
| SEO | Inspección del HTML construido: metadatos, canonical, encabezados, idioma, enlaces y contenido visible sin depender de hidratación. |
| Indexación | Sitemap y robots coherentes con el dominio y entorno; estados 200/404/redirecciones correctos; privados excluidos y protegidos. |
| Datos estructurados | JSON válido y entidades coherentes con el contenido; validación externa cuando haya acceso, sin garantizar rich results. |
| Rendimiento | Medición de producción con URL, herramienta y condiciones registradas; distinguir laboratorio y campo. |
| Seguridad | Ningún secreto en artefactos públicos; controles de entradas y autorización cuando apliquen; cabeceras verificadas donde se sirven. |

No uses el servidor de preview local como prueba de cabeceras del hosting. Si el despliegue está autorizado y disponible, revisa la URL final: dominio, HTTPS, canonical, indexación, headers y flujo principal. Las pruebas sobre servicios externos deben mantenerse dentro del alcance y evitar operaciones reales irreversibles.

Para incidencias, informa gravedad y consecuencia concreta. Corrige lo que introdujiste; registra problemas previos que impidan validar sin atribuirte una solución inexistente. No declares «listo para producción» si faltan dominio definitivo, controles esenciales o una integración crítica.

Resume el resultado con lo implementado, comandos y pruebas ejecutados, resultados medidos y pendientes. Si no hay navegador, red, dependencias o credenciales disponibles, entrega el trabajo posible e indica exactamente qué comprobación queda pendiente. No fabriques capturas, puntuaciones ni resultados.
