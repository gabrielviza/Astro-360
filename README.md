<p align="center">
  <img src="assets/hero.svg" width="100%" alt="Astro 360 · De la entrevista a tu web. Tu marca, tu página y tu objetivo.">
</p>

<p align="center">
  <a href="#inicio-rápido"><img alt="Codex y Claude Code" src="https://img.shields.io/badge/Codex-Claude_Code-E8590C?style=for-the-badge&amp;labelColor=141414"></a>
  <a href="#stack"><img alt="Astro y TypeScript" src="https://img.shields.io/badge/Astro-TypeScript-2F6FED?style=for-the-badge&amp;labelColor=141414"></a>
  <a href="#catálogo-a-whatsapp"><img alt="Carrito a WhatsApp" src="https://img.shields.io/badge/Carrito-WhatsApp-218653?style=for-the-badge&amp;labelColor=141414"></a>
  <a href="https://www.skool.com/ecosistema-digital-360/about"><img alt="Comunidad Ecosistema Digital 360" src="https://img.shields.io/badge/Comunidad-Ecosistema_Digital_360-E8590C?style=for-the-badge&amp;labelColor=141414"></a>
</p>

<p align="center"><b>Cuéntale a la IA qué vendes y a quién. Astro-360 te entrevista y convierte tus respuestas en una web que puedes editar, probar y publicar.</b></p>

<p align="center">Una habilidad en español para <b>Codex y Claude Code</b>. Crea páginas informativas, landings de venta, experiencias inmersivas y catálogos con carrito a WhatsApp. Cada proyecto parte de tu marca, tus materiales y la acción que quieres que complete el visitante.</p>

<p align="center">
  <a href="#así-se-ve">Así se ve</a> ·
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="#prompt-inicial">Prompt inicial</a> ·
  <a href="#para-qué-rubros-sirve">Rubros</a> ·
  <a href="#cómo-trabaja-la-habilidad">Método</a> ·
  <a href="#catálogo-a-whatsapp">WhatsApp</a> ·
  <a href="#stack">Stack</a> ·
  <a href="#estructura-del-repositorio">Estructura</a> ·
  <a href="#preguntas-frecuentes">FAQ</a>
</p>

<p align="center"><a href="https://github.com/gabrielviza/Astro-360/archive/refs/heads/main.zip"><b>Descargar ZIP</b></a> · <a href="docs/PROMPT-BOOTCAMP.md"><b>Material para la clase y la PPT</b></a></p>

---

## Así se ve

<details open>
<summary>Entrevista de ejemplo · Rutas Andinas, agencia ficticia de la portada</summary>

**Tú** — Quiero una web para vender excursiones al Valle Sur.

**Asistente** — ¿Quién compra la excursión y qué necesitas saber para cotizarla?

**Tú** — Viajeros que ya están en Cusco. Necesito la fecha y el número de pasajeros. Confirmamos por WhatsApp.

**Asistente** — ¿Tienes logo, fotos del recorrido, itinerario y un número comercial? Si tienes una web de referencia, dime qué parte te gusta.

**Tú** — Tengo logo, seis fotos y el itinerario. Me gustan las portadas con paisajes grandes. El número me lo pasan mañana.

**Asistente** — Abriré con una foto del valle y el botón «Consultar fechas». Luego mostraré las paradas y lo que incluye la excursión. El visitante elegirá fecha y pasajeros y podrá copiar la consulta. Dejaré el número en la configuración para activar WhatsApp cuando lo tengas.

</details>

## Inicio rápido

Necesitas Codex o Claude Code con acceso a una carpeta de trabajo. Para ejecutar la web necesitarás Node.js compatible con el proyecto y su gestor de paquetes. El repositorio contiene la habilidad. La web se genera en tu propia carpeta.

**Opción A · Instala desde el ZIP**

1. [Descarga Astro-360](https://github.com/gabrielviza/Astro-360/archive/refs/heads/main.zip) y descomprímelo. Abre una carpeta para tu web, por ejemplo `mi-web`.
2. Copia la carpeta completa `skills/astro-360` en la ruta de tu herramienta. Crea los directorios que falten. Conserva `references`, `agents` y `assets` junto a `SKILL.md`.
3. Abre una conversación nueva en `mi-web`. Selecciona la habilidad y pega el [prompt inicial](#prompt-inicial).

| Herramienta | Comprueba que existe este archivo | Invocación |
| --- | --- | --- |
| Codex | `mi-web/.agents/skills/astro-360/SKILL.md` | `$astro-360` |
| Claude Code | `mi-web/.claude/skills/astro-360/SKILL.md` | `/astro-360` |

**Opción B · Instala con Git en macOS o Linux**

Ejecuta desde la carpeta donde quieres crear `mi-web`. Elige solo el comando de tu herramienta en el segundo paso.

```bash
git clone https://github.com/gabrielviza/Astro-360.git
mkdir mi-web
```

Para Codex

```bash
mkdir -p mi-web/.agents/skills
cp -R Astro-360/skills/astro-360 mi-web/.agents/skills/
```

Para Claude Code

```bash
mkdir -p mi-web/.claude/skills
cp -R Astro-360/skills/astro-360 mi-web/.claude/skills/
```

Si ya tienes una instalación, revisa su ubicación antes de copiar. Para actualizar, ejecuta `git -C Astro-360 pull --ff-only` con el repositorio limpio y sustituye la copia anterior tras guardar tus cambios.

## Prompt inicial

Copia el bloque completo. En Claude Code cambia la primera palabra por `/astro-360`.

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

**Para el docente** · [Abrir el guion con cuatro ejercicios](docs/PROMPT-BOOTCAMP.md). Comparte en la diapositiva [github.com/gabrielviza/Astro-360](https://github.com/gabrielviza/Astro-360).

## Para qué rubros sirve

| Negocio | Qué conviene enseñar primero | Acción principal |
| --- | --- | --- |
| Arquitectura o inmobiliaria | Proyectos, ubicación y planos | Solicitar una visita |
| Turismo | Recorrido, duración y servicios incluidos | Consultar fechas |
| Salón o spa | Trabajos, servicios y horarios | Consultar disponibilidad |
| Curso o infoproducto | Resultado, clase de muestra y temario | Ir a la inscripción externa |
| Producto de diseño | Materiales, detalles y acabados en fotos o 3D | Preguntar por una variante |
| Ropa, flores o regalos | Productos, variantes y precios | Preparar una consulta por WhatsApp |

## Cómo trabaja la habilidad

1. **Entrevista.** Revisa lo que ya compartiste. Pregunta por el público, la oferta y el siguiente paso del visitante.
2. **Dirección visual.** Usa logo, colores, tipografías, fotos y referencias. Identifica qué falta y qué recursos son provisionales.
3. **Recorrido.** Organiza la página alrededor de una decisión. Si vendes un curso, una lección de muestra puede resolver más dudas que una lista de beneficios.
4. **Construcción.** Genera las páginas Astro, separa los datos editables de la presentación y añade la interacción necesaria.
5. **Pruebas y entrega.** Comprueba la compilación, el móvil, el teclado, los enlaces y la acción principal. Entrega el código, los comandos y las comprobaciones pendientes.

### Qué aprender de los proyectos de referencia

| Caso | Técnica que puedes trasladar a otra web |
| --- | --- |
| TORO | Recorrer un único modelo 3D con la cámara y explicar cada detalle al hacer scroll |
| Magnifest | Conectar cada beneficio con una demostración antes de mostrar la oferta |
| Valdani 21 | Combinar fotografía a pantalla completa, tipografía y galería editorial |
| Ferreñaf | Separar servicios en páginas con consultas específicas |
| Inmersiva y DrawSVG | Dibujar un recorrido al avanzar y retroceder por la página |

Consulta las [rutas de diseño](skills/astro-360/references/rutas.md) y el [origen de los casos](docs/ORIGEN.md). Las fotografías, modelos 3D y sitios de clientes quedan fuera de la descarga.

## Catálogo a WhatsApp

Prueba en clase con dos variantes de una camiseta. La persona selecciona tallas, revisa su carrito y decide si envía el mensaje.

| Variante | Cantidad | Precio unitario | Importe |
| --- | ---: | ---: | ---: |
| Camiseta S | 2 | S/ 19,90 | S/ 39,80 |
| Camiseta M | 1 | S/ 20,50 | S/ 20,50 |
| **Subtotal** | **3** | | **S/ 60,30** |

> Hola, quisiera consultar disponibilidad.<br>
> 2 × Camiseta S · S/ 39,80<br>
> 1 × Camiseta M · S/ 20,50<br>
> Subtotal estimado S/ 60,30<br>
> ¿Me confirman el total y la entrega?

**Prueba de clase.** Quita las dos camisetas S. El mensaje debe incluir únicamente la M y el subtotal debe cambiar a S/ 20,50. Comprueba que puedes volver al carrito antes de enviar.

[Guía de integración](skills/astro-360/references/contacto.md) · [Código reutilizable](skills/astro-360/assets/whatsapp.mjs) · [Pruebas](tests/whatsapp.test.mjs)

## Stack

| Tecnología | Cuándo usarla |
| --- | --- |
| Astro, HTML y CSS | Contenido estático, composición adaptable y páginas indexables |
| TypeScript | Menús, galerías, selección de variantes y carrito |
| GSAP y ScrollTrigger | Secuencias de animación vinculadas al desplazamiento |
| Lenis | Desplazamiento suavizado cuando favorece la experiencia |
| SVG y Three.js | Trazos, modelos y vistas interactivas cuando aportan información |

Para una web de servicios puede bastar con fotos y HTML. Si usas movimiento, deja el contenido accesible al pausarlo y cuando el dispositivo solicite reducir animaciones.

## Estructura del repositorio

```text
Astro-360/
├── assets/                    Portada del repositorio
├── docs/                      Guion de clase y procedencia
├── skills/astro-360/
│   ├── SKILL.md               Instrucciones del asistente
│   ├── agents/                Configuración de Codex
│   ├── assets/whatsapp.mjs    Subtotales y mensajes
│   └── references/            Guías por tipo de proyecto
└── tests/                     Pruebas del carrito
```

Para probar el módulo desde la raíz del repositorio con Node.js ejecuta `node --test tests/whatsapp.test.mjs`. Para ver tu web, abre la carpeta del proyecto generado y sigue su README.

### Guías para profundizar

- **Diseño** · [Brief de marca](skills/astro-360/references/brief-diseno.md) · [Dirección editorial](skills/astro-360/references/editorial-nichos.md)
- **Interacción** · [Arquitectura y movimiento](skills/astro-360/references/arquitectura-movimiento.md) · [Portfolio y DrawSVG](skills/astro-360/references/portfolio-drawsvg.md)
- **Entrega** · [SEO y rendimiento](skills/astro-360/references/seo-rendimiento.md) · [Seguridad](skills/astro-360/references/seguridad.md) · [Validación](skills/astro-360/references/validacion.md)
- **Mantenimiento** · [Habilidad](skills/astro-360/SKILL.md) · [Evolución](skills/astro-360/references/evolucion.md) · [Contribuir](CONTRIBUTING.md) · [Historial](CHANGELOG.md)

## Conceptos clave

- **Brief** reúne la información del negocio que orienta las decisiones de diseño.
- **CTA** es la llamada a la acción, como «Consultar fechas» o «Ver clase de muestra».
- **Web estática** significa que las páginas se generan antes de publicarlas. El navegador todavía puede ejecutar un carrito o una animación.
- **Build** es el proceso que prepara los archivos de publicación. En un proyecto Astro estático suelen quedar en `dist/`.

## Ecosistema 360

Puedes combinar [Edición 360](https://github.com/gabrielviza/edicion-360) para preparar contenido, **Astro-360** para construir la página y [SEO 360](https://github.com/gabrielviza/seo-360) para trabajar la visibilidad orgánica. Para gestionar contactos y dar seguimiento a las ventas, explora [CRM Agéntico 360](https://github.com/gabrielviza/crm-agentico-360). Cada herramienta se instala por separado.

## Cómo protege tu proyecto

- Usa fotos y textos autorizados. Identifica los materiales de demostración y evita publicar reseñas o cifras inventadas.
- Guarda las claves del servicio de correo fuera del navegador y del repositorio. Comprueba que el formulario muestra los errores y conserva los datos escritos.
- Revisa el destino de cada botón. Publicar el código de la habilidad y publicar la web de tu cliente son decisiones independientes.

## Límites

El carrito prepara una consulta. El comercio confirma stock, entrega y precio. Astro-360 no registra pedidos, cobra tarjetas ni administra usuarios. Puedes enlazar una plataforma externa de pago o inscripción. Si necesitas inventario en tiempo real, cuentas o un panel de administración, planifica también el servicio que gestionará esos datos.

## Preguntas frecuentes

**¿Puedo empezar sin logo o fotos?** Sí. Pide una propuesta provisional y una lista de materiales por sustituir antes de publicar.

**¿Debo tener un modelo 3D?** Solo si quieres mostrar un objeto interactivo. Con fotos puedes crear un recorrido por detalles y acabados.

**¿El formulario envía correos por sí solo?** Necesita un servicio receptor configurado. Para una consulta sencilla puedes elegir WhatsApp.

**¿Qué hago si la habilidad no aparece?** Abre la carpeta de la web en una sesión nueva. Verifica la ruta de instalación y evita duplicar la carpeta como `astro-360/astro-360/SKILL.md`.

**¿Cómo publico la web?** Pide al asistente que ejecute el build del proyecto generado. Sube la salida estática a tu hosting y comprueba los enlaces, el formulario y las rutas desde el dominio final.

## Acerca de

**Astro-360 v1.1.0** fue creada por **Gabriel Viza** ([@gabriel.viza](https://www.instagram.com/gabriel.viza)) para la comunidad [Ecosistema Digital 360](https://www.skool.com/ecosistema-digital-360/about).
