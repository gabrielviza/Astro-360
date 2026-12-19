// Recibe el número internacional ya normalizado. No envía mensajes.
export function enlace(numero, texto) {
  if (typeof numero !== 'string' || !/^[1-9]\d{6,14}$/.test(numero))
    throw new Error('Revisa el número internacional')
  if (typeof texto !== 'string' || !texto.trim()) throw new Error('Falta el mensaje')
  return 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto.trim())
}

// Precios enteros en unidades menores de una misma moneda.
export function resumen(productos, cantidades, moneda, idioma = 'es-PE') {
  const formato = new Intl.NumberFormat(idioma, { style: 'currency', currency: moneda })
  const escala = 10 ** formato.resolvedOptions().maximumFractionDigits
  const precio = valor => formato.format(valor / escala)
  const porId = new Map(productos.map(p => [p.id, p]))
  if (porId.size !== productos.length) throw new Error('Códigos duplicados')
  const lineas = []
  let total = 0
  for (const [id, cantidad] of cantidades) {
    const p = porId.get(id)
    if (!p || !p.disponible || !Number.isSafeInteger(cantidad) || cantidad < 1)
      throw new Error('Revisa la selección')
    if (!Number.isSafeInteger(p.precio) || p.precio < 0) throw new Error('Precio inválido')
    const importe = p.precio * cantidad
    total += importe
    if (!Number.isSafeInteger(total)) throw new Error('Importe fuera de rango')
    lineas.push(cantidad + ' × ' + p.nombre + ' (' + id + ') · ' + precio(importe))
  }
  if (!lineas.length) throw new Error('Carrito vacío')
  const texto = ['Hola, quisiera consultar disponibilidad.', ...lineas,
    'Subtotal estimado ' + precio(total), '¿Me confirman el total y la entrega?'].join('\n')
  return { total, texto }
}
