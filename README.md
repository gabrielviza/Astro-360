# Astro-360 · Bootcamp de Ecosistema Digital 360

**Versión 1.1.0 · Codex y Claude Code**

Convierte una conversación con el cliente en una web estática en Astro. El asistente revisa tus materiales, te pregunta lo que falta y construye el proyecto con una acción principal que puedas probar.

[Prompt para la PPT y ejercicios](docs/PROMPT-BOOTCAMP.md) · [Casos de diseño](skills/astro-360/references/rutas.md) · [WhatsApp](skills/astro-360/references/contacto.md)

## Inicio rápido con el ZIP

1. Descomprime el paquete y abre una carpeta nueva para la web en tu editor.
2. Copia la carpeta completa `skills/astro-360` en la ruta correspondiente. Crea las carpetas ocultas si faltan. Si ya tienes una versión instalada, revisa su ubicación para evitar duplicados.
3. Abre un chat nuevo en el proyecto. Comprueba que puedes seleccionar la habilidad y pega el prompt. En Claude Code sustituye `$astro-360` por `/astro-360`.

| Herramienta | Ruta final dentro del proyecto |
| --- | --- |
| Codex | `.agents/skills/astro-360/SKILL.md` |
| Claude Code | `.claude/skills/astro-360/SKILL.md` |

Conserva las subcarpetas junto a SKILL.md. Para ejecutar la web necesitarás Node.js compatible con la versión de Astro elegida y el gestor de paquetes del proyecto. Ejecuta los comandos del README generado en la carpeta de la web.

## Prompt inicial

```text
$astro-360 Actúa como diseñador web y desarrollador full stack senior
especializado en front-end, UX y conversión. Antes de diseñar, entrevístame
paso a paso sobre mi negocio, público, oferta y acción principal.
Pídeme logo, referencias, textos y fotos. Si vendo productos, solicita
variantes, precios y WhatsApp. Espera mis respuestas.

Con mi contexto, crea una web limpia, rápida y accesible en Astro,
sin base de datos. Prioriza el móvil y usa movimiento cuando ayude
a explicar la oferta. Implementa y prueba la acción principal.
Entrégame el repositorio con instrucciones para editar y publicar.
```

## Qué puedes construir

| Objetivo | Ejemplo | Acción que debes probar |
| --- | --- | --- |
| Explicar servicios | Web informativa con galería y contacto | Solicitar cotización |
| Vender un infoproducto | Landing con muestra, temario y precio | Ir a la inscripción externa |
| Mostrar un producto | Recorrido con fotos, SVG o 3D | Consultar por el acabado elegido |
| Recibir consultas de compra | Catálogo con variantes y carrito local | Revisar el subtotal y abrir WhatsApp |

La habilidad genera el proyecto a partir de tus respuestas. Los formularios de correo necesitan un destino configurado. WhatsApp abre un borrador que el visitante envía. No se registran pedidos, se cobran pagos ni se reserva inventario dentro de la web.

## Repositorio para mantenimiento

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
