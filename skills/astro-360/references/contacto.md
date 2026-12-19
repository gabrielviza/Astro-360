# Contacto y carrito sin base de datos

## Escoger el canal

- Para consultas directas usa un enlace con el servicio o producto elegido. Pide el número comercial internacional y confirma el país. Quita espacios, guiones y el signo +. Si falta destino, deja una vista previa con «Copiar consulta» y explica dónde configurarlo.
- Para un formulario a WhatsApp recoge los campos mínimos con etiquetas y límites. Valida al enviar, muestra errores junto al campo y conserva lo escrito. Previsualiza el texto y usa «Abrir WhatsApp». El visitante revisa y envía. No muestres «Enviado» al abrir el enlace. Evita datos sensibles en URLs.
- Si se solicita correo, conecta un endpoint autorizado mediante POST. Comprueba validación del receptor, protección contra spam, estados de espera, éxito y error. Mantén las claves fuera del cliente. Si falta servicio, identifica la integración pendiente. No simules entregas.

## Selección de productos

Copia [whatsapp.mjs](../assets/whatsapp.mjs) a src/scripts/ si encaja. Impórtalo desde un script procesado por Astro. Genera las fichas desde datos locales. Cada variante tiene un id único, nombre que incluye la opción, disponibilidad booleana y precio entero en unidades menores. Para PEN, 1990 representa S/ 19,90.

```js
import { enlace, resumen } from './whatsapp.mjs'
const cantidades = new Map()
function cambiar(id, cantidad) {
  if (!Number.isSafeInteger(cantidad) || cantidad < 0) throw new Error('Cantidad inválida')
  if (cantidad === 0) cantidades.delete(id)
  else cantidades.set(id, cantidad)
}
function preparar(productos, numero) {
  const { texto, total } = resumen(productos, cantidades, 'PEN')
  return { texto, total, href: enlace(numero, texto) }
}
```

Adapta moneda e idioma. Implementa agregar, incrementar, restar, quitar y vaciar con botones accesibles. Al cambiar, borra el enlace anterior, recalcula desde el catálogo y anuncia la cantidad con aria-live. Si está vacío o hay error, desactiva la salida. Muestra la vista previa mediante textContent. Permite copiar el texto para listas largas. Usa un enlace normal para abrir el chat. No borres la selección al volver. Ofrece contacto directo en HTML si falla JavaScript.

Usa memoria por defecto. Si se pide guardar el carrito, guarda solo códigos y cantidades, comprueba su vigencia al restaurar y tolera almacenamiento bloqueado. El comercio confirma precio, entrega y stock. Sin precios, omite importes y usa enlace con una lista de consulta.

Prueba con teclado y móvil. Dos unidades de 19,90 y una de 20,50 deben sumar 60,30. Elimina la primera variante y verifica 20,50. Revisa caracteres como & y # al decodificar el enlace. Simula errores del formulario. Detén la prueba antes del envío real salvo autorización.
