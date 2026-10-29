# Ampliar Astro-360

Pide «Actualiza Astro-360 con…» e indica la técnica o caso y si deseas publicarlo en GitHub. El flujo está en [evolución](skills/astro-360/references/evolucion.md).

1. Trabaja en el checkout canónico; revisa `git status` y preserva cambios ajenos.
2. Documenta problema, regla transferible, límites y evidencia. Consulta fuentes oficiales para APIs.
3. Actualiza el módulo y su enlace en SKILL.md sin duplicar instrucciones.
4. Valida metadatos y rutas. Si está disponible el creador local:

   ```sh
   python3 "${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-creator/scripts/quick_validate.py" skills/astro-360
   ```

5. Ejecuta los scripts o ejemplos añadidos. Para movimiento registra caso reproducible, viewport y estados. Markdown válido no demuestra calidad visual.
6. Actualiza versión en SKILL.md, README y CHANGELOG. Revisa `git diff --check` y el diff completo.
7. Haz commit y publica dentro del alcance autorizado. En colaboración, usa rama y PR; en este repositorio personal puede usarse push normal cuando corresponda. No cambies visibilidad ni fuerces historia por una actualización ordinaria.

## Criterios

- Una web sobria puede resolverse sin GSAP ni 3D.
- Movimiento fiel exige observar estados, no solo copiar colores.
- Actualizar la habilidad no modifica webs de clientes por sí solo.
- Un patrón nuevo incluye alternativa accesible y cómo comprobarla.
- Las pruebas históricas se distinguen de las nuevas.

Versionado del repositorio: patch para correcciones, minor para capacidades compatibles, major para cambios incompatibles.
