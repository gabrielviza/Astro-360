import test from 'node:test'
import assert from 'node:assert/strict'
import { enlace, resumen } from '../skills/astro-360/assets/whatsapp.mjs'

const ropa = [
  { id: 'S', nombre: 'Café & lino #1 · S', disponible: true, precio: 1990 },
  { id: 'M', nombre: 'Café & lino #1 · M', disponible: true, precio: 2050 },
  { id: 'L', nombre: 'Lino L', disponible: false, precio: 2050 },
]
const calcular = entradas => resumen(ropa, new Map(entradas), 'PEN')
test('variantes, cantidad y eliminación', () => {
  const carrito = new Map([['S', 2], ['M', 1]])
  const { total, texto } = calcular(carrito)
  assert.equal(total, 6030)
  assert.match(texto, /60[.,]30/)
  assert.ok(texto.includes('· S') && texto.includes('· M'))
  carrito.delete('S')
  assert.equal(calcular(carrito).total, 2050)
})
test('un único parámetro conserva caracteres y saltos', () => {
  const { texto } = calcular([['S', 1]])
  const url = new URL(enlace('12025550123', texto))
  assert.equal(url.origin + url.pathname, 'https://wa.me/12025550123')
  assert.deepEqual([...url.searchParams], [['text', texto]])
})
test('rechaza vacíos, agotados, códigos inexistentes y cantidades inválidas', () => {
  assert.throws(() => calcular([]))
  for (const par of [['L', 1], ['X', 1], ['S', -1], ['S', 0], ['M', 1.5]])
    assert.throws(() => calcular([par]))
  assert.throws(() => enlace('', 'Hola'))
  assert.throws(() => enlace('12025550123', '  '))
})
