# SEO y rendimiento en Astro

## SEO de cada ruta pública

Define una intención principal por página, URL legible y enlaces internos relevantes. Redacta contenido específico que resuelva la necesidad del visitante. No inventes volúmenes de búsqueda ni posiciones. Si no hay investigación disponible, presenta términos como hipótesis por validar.

Centraliza los metadatos con propiedades tipadas: título, descripción, canonical, robots y vista social. Genera título y descripción propios por ruta; usa un H1 principal claro y jerarquía de encabezados coherente. Open Graph facilita compartir; no lo presentes como garantía de posicionamiento.

Normaliza host, HTTPS y política de barra final al generar URLs. Configura `site` con el dominio de producción confirmado. Las canonical deben ser absolutas y corresponder a la versión preferida de cada página, nunca apuntar todas al inicio. Si falta dominio, documenta el pendiente y evita publicar URLs de ejemplo.

Genera sitemap con URLs públicas, canónicas e indexables; excluye paneles, pruebas y rutas sin valor de búsqueda. Con `@astrojs/sitemap`, comprueba lo realmente generado: las rutas dinámicas renderizadas bajo demanda pueden necesitar un inventario explícito. Configura `robots.txt` y enlaza el sitemap cuando el dominio sea definitivo.

`robots.txt` no protege datos privados ni garantiza desindexación. Una página bloqueada al rastreo puede impedir leer su `noindex`. Usa autenticación para entornos privados; revisa que producción no herede `noindex` de staging. Comprueba redirecciones y estados HTTP reales, incluida una 404 que no devuelva 200.

Agrega JSON-LD solo si describe contenido y entidades reales visibles. Elige tipos adecuados (por ejemplo Organization, LocalBusiness, Article, Product o BreadcrumbList) y verifica sus requisitos actuales. No inventes reseñas, precios, disponibilidad ni elegibilidad para rich results. Serializa de forma segura y escapa `<` como `\u003c` en JSON incrustado para evitar cierres de script.

En negocios locales, mantén nombre, dirección y teléfono coherentes y verificados. En sitios multilingües, usa rutas estables, `lang`, canonical por idioma y `hreflang` recíprocos, con `x-default` cuando corresponda. No generes variantes por ciudad o idioma sin contenido propio útil. En migraciones, mapea URLs anteriores a destinos equivalentes con redirecciones permanentes y evita cadenas.

## Presupuesto y medición

Reduce JavaScript enviado: componentes Astro por defecto, hidratación selectiva, dependencias pequeñas y terceros diferidos según necesidad. No uses `client:only` para esconder todo el contenido público detrás de JavaScript.

Usa las capacidades de imagen de la versión instalada de Astro cuando sean compatibles con los recursos. Define dimensiones y tamaños responsive; comprime con formatos adecuados. La imagen LCP no debe cargarse perezosamente; reserva lazy loading para imágenes fuera de la primera pantalla. Evita precargar todo. Optimiza fuentes y sus variantes y reserva espacio para medios y widgets.

Acuerda presupuestos medibles según el proyecto. Como punto de partida interno para una página pública sencilla, intenta mantener el JavaScript inicial propio comprimido por debajo de 100 KB y las imágenes iniciales por debajo de 500 KB; adapta estos presupuestos al contenido real y reporta desviaciones. No son estándares universales ni criterios directos de ranking.

Objetivos de Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1 en el percentil 75 de visitas reales, considerando móvil y escritorio. Usa Lighthouse/PageSpeed para diagnóstico de laboratorio y datos de campo cuando estén disponibles; una prueba local no demuestra esos resultados reales y TBT no equivale a INP.

Configura caché de assets versionados y compresión donde el hosting lo permita. Evita almacenar contenido privado en cachés compartidas. Mide páginas representativas tras build, no solo el servidor de desarrollo. No declares puntuaciones que no hayas obtenido.

## Fuentes para comprobar APIs y criterios cambiantes

- [Astro: configuración](https://docs.astro.build/en/reference/configuration-reference/)
- [Astro: sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Astro: imágenes](https://docs.astro.build/en/guides/images/)
- [Google Search: guía de SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search: datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Web Vitals](https://web.dev/articles/vitals)

Consulta solo lo relevante para la versión y tarea. SEO es una práctica continua; no garantices indexación ni posiciones.
