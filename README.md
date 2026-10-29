# Astro-360

Habilidad reutilizable para crear webs con **Astro, narrativa visual y movimiento con propósito**. Reúne el método de Inmersiva y permite incorporar nuevas técnicas con historial en GitHub.

**Versión:** 1.0.0 · **Nombre visible:** Astro-360 · **Invocación:** `$astro-360`.

## Incluye

- Brief, narrativa, dirección visual, componentes Astro y contenido editable.
- GSAP/ScrollTrigger, Lenis coordinado y Three.js cuando aporte al proyecto.
- Arquitectura, inmobiliaria, joyería, portfolio y dibujo SVG por scroll.
- Móvil, teclado, pausa, movimiento reducido, fallback y comprobaciones.
- Procedimiento para ampliar la habilidad y registrar cada versión.

No es un starter ejecutable ni exige todas esas librerías. Conserva el stack y preferencias del proyecto. Evoluciona desde `astro-inmersiva`, que se mantiene intacta para los trabajos anteriores.

## Usarla

```text
Usa $astro-360 para crear una web de arquitectura con dirección editorial
clara, proyectos reales y scroll que explique el proceso.
```

```text
Usa $astro-360 para añadir un SVG dibujado por scroll,
con alternativa estática accesible y pausa manual.
```

```text
Actualiza $astro-360 con lo aprendido en este proyecto.
Añade el patrón, sus límites y pruebas; documenta y sube la mejora a GitHub.
```

## Instalación con una sola fuente

Clona y enlaza `skills/astro-360` en el directorio de habilidades de tu entorno. Esta instalación utiliza `~/.codex/skills`, siguiendo el destino del creador local. Adapta el destino si tu configuración utiliza otro.

```sh
git clone https://github.com/gabrielviza/Astro-360.git
cd Astro-360
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
ln -s "$PWD/skills/astro-360" "${CODEX_HOME:-$HOME/.codex}/skills/astro-360"
```

El repositorio privado requiere acceso de GitHub. Si ya existe una instalación, revisa su destino antes de cambiarla. El enlace mantiene sincronizada la habilidad con el checkout; conserva esa carpeta en una ubicación estable. Si no aparece en la sesión actual, abre un chat nuevo para comprobar su descubrimiento.

Antes de actualizar desde otro equipo revisa `git status`. Con el checkout limpio, usa `git pull --ff-only`; si hay cambios o divergencia, revísalos antes de continuar.

## Documentación

| Archivo | Propósito |
| --- | --- |
| [SKILL.md](skills/astro-360/SKILL.md) | Método y selección de módulos |
| [Arquitectura y movimiento](skills/astro-360/references/arquitectura-movimiento.md) | Ciclo de vida, scroll y 3D |
| [Editorial y nichos](skills/astro-360/references/editorial-nichos.md) | Adaptación de referencias |
| [Portfolio y DrawSVG](skills/astro-360/references/portfolio-drawsvg.md) | Patrones de interacción |
| [Evolución](skills/astro-360/references/evolucion.md) | Incorporar aprendizajes |
| [Contribuir](CONTRIBUTING.md) | Validación y publicación |
| [Historial](CHANGELOG.md) | Versiones y alcance |
| [Origen](docs/ORIGEN.md) | Evidencia y procedencia |

Estructura basada en el [formato de habilidades de OpenAI](https://developers.openai.com/plugins/build/skills).
