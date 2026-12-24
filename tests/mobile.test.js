import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const script = readFileSync(new URL('../mobile/menuData.js', import.meta.url), 'utf8')
const ui = readFileSync(new URL('../mobile/views.js', import.meta.url), 'utf8')
const env = vm.createContext({
  matchMedia: () => ({ matches: true }),
  document: { querySelector: () => null },
  assets: new Proxy({}, { get: () => '' }),
  icons: new Proxy({}, { get: () => '' }),
})
const evaluate = (code) => vm.runInContext(code, env)
evaluate(script + '\n' + ui)

test('Every food on the plate has its own target, selector, title and description', () => {
  const dishes = evaluate('data')
  assert.equal(dishes.length, 8)
  const descriptions = new Set()
  const markup = evaluate('menu()')
  for (const [i, [name, short, id, line1, line2]] of dishes.entries()) {
    assert.equal(
      markup.split('data-a="spot' + i + '"').length - 1,
      2,
      'Expected a plate marker and a selector for ' + name,
    )
    const panel = evaluate('spot=' + i + ';menu().split(\'data-group="Selected dish"\')[1]')
    for (const text of [name, line1, line2]) assert.ok(panel.includes(text), text)
    descriptions.add(line1 + ' ' + line2)
  }
  assert.equal(descriptions.size, 8)
  for (const id of ['bread', 'chana', 'curd', 'fryums']) assert.ok(dishes.some((row) => row[2] === id))
})
test('A quantity change adds one meal price and keeps one delivery fee', () => {
  assert.equal(evaluate('qty=1;total()'), 80)
  assert.equal(evaluate('qty=2;total()'), 150)
  assert.equal(evaluate('qty=6;total()'), 430)
})
