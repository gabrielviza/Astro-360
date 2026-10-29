# Actualizar Astro-360

Amplía la habilidad cuando se solicite incorporar una técnica, corregir un patrón o documentar un aprendizaje. Usarla para crear una web no implica modificarla ni publicar automáticamente.

## Fuente canónica

La fuente está en `skills/astro-360/` del repositorio [Astro-360](https://github.com/gabrielviza/Astro-360). Si la instalación es un enlace simbólico, resuélvelo y edita el destino. Si es una copia, identifica el checkout canónico y evita mantener dos versiones por separado. README, CHANGELOG y CONTRIBUTING viven en la raíz del repositorio.

## Incorporación

1. Inspecciona el caso y separa evidencia de propuestas sin probar.
2. Extrae una regla transferible con contexto y límites; no universalices constantes ni preferencias de un cliente.
3. Actualiza el módulo correspondiente. Crea otra referencia solo para un tema sustancial y enlázala desde SKILL.md indicando cuándo leerla. Evita copiar manuales completos.
4. Añade ejemplo y comprobación observable. Ejecuta scripts nuevos; prueba patrones de interacción en una implementación adecuada y registra lo pendiente.
5. Valida nombre, frontmatter, rutas y ausencia de instrucciones provisionales con `skill-creator/scripts/quick_validate.py` si está disponible; en otro caso revisa esos invariantes y declara el límite.
6. Incrementa `metadata.version`, actualiza README y registra fecha, motivo, cambios y pruebas en CHANGELOG. Revisa un diff limitado al encargo.
7. Si se pidió GitHub, realiza commit y publica en el remoto autorizado; respeta protecciones y cambios ajenos, sin force-push. Verifica el commit remoto y entrega enlace. Sin conexión, conserva cambios y explica lo pendiente.

Convención: patch para correcciones, minor para módulos compatibles, major para cambios incompatibles. Usa la fecha del usuario y distingue pruebas históricas de nuevas.

## Ficha de técnica

- Problema, cuándo usarla y cuándo elegir algo más simple.
- Fuente, implementación examinada y fecha.
- Dependencias, archivos y ciclo de vida.
- Interacción, móvil, teclado, pausa y fallback.
- Ejemplo transferible y pruebas realizadas/pendientes.

Solicitud de ejemplo: «Actualiza $astro-360 con este caso de MorphSVG, verifica el ejemplo y sube la documentación a GitHub». Esto amplía instrucciones y recursos, no entrena pesos del modelo.
