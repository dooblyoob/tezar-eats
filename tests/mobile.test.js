import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { menu as site } from '../src/menuData.js'
const script = readFileSync(new URL('../mobile/menuData.js', import.meta.url), 'utf8')
const ui = readFileSync(new URL('../mobile/views.js', import.meta.url), 'utf8')
function setup() {
  const env = vm.createContext({
    matchMedia: () => ({ matches: true }),
    document: { querySelector: () => null },
    assets: new Proxy({}, { get: () => '' }),
    icons: new Proxy({}, { get: () => '' }),
  })
  const evaluate = (code) => vm.runInContext(code, env)
  evaluate(script + '\n' + ui)
  return evaluate
}
test('Every plate has independent descriptions, markers and selectors for all its dishes', () => {
  const evaluate = setup()
  const days = evaluate('week')
  assert.equal(days.length, 7)
  for (const [idx, day] of days.entries()) {
    assert.equal(day.day, site[idx].day)
    const bowls = day.items
    assert.equal(bowls.length, [9, 9, 8, 8, 10, 8, 10][idx])
    const markup = evaluate('selectDay(' + idx + ');menu()')
    const notes = new Set()
    for (const [i, [name, short, id, line1, line2]] of bowls.entries()) {
      assert.equal(
        markup.split('data-a="spot' + i + '"').length - 1,
        2,
        'Expected a marker and thumbnail for ' + name,
      )
      const panel = evaluate('spot=' + i + ';menu().split(\'data-group="Selected dish"\')[1]')
      for (const value of [name, line1, line2]) assert.ok(panel.includes(value), value)
      notes.add(line1 + ' ' + line2)
    }
    assert.equal(notes.size, bowls.length)
    const webDay = site[idx]
    assert.equal(webDay.dishes.length, bowls.length)
    assert.equal(webDay.chapatis.art, 'chapati')
    assert.equal(bowls[webDay.dishes.indexOf('chapatis')][2], 'bread')
    assert.equal(bowls[webDay.dishes.indexOf('gravy')][2], webDay.gravy.art)
  }
})
test('All seven service days support only today’s order button, including when browsing past days', () => {
  const evaluate = setup()
  for (let today = 0; today < 7; today++) {
    evaluate(
      "serviceDay=serviceDate(new Date('2026-12-" +
        (21 + today) +
        "T04:00:00Z'));today=weekday(serviceDay)",
    )
    assert.equal(evaluate('today'), today)
    const overview = evaluate('weeklyMenu()')
    assert.equal((overview.match(/>Today</g) || []).length, 1)
    for (let i = 0; i < 7; i++) {
      assert.ok(overview.includes('data-a="day' + i + '"'))
      const view = evaluate('selectDay(' + i + ');menu()')
      const isToday = i === today
      assert.ok(view.includes('Weekly menu'))
      assert.equal(view.includes('Order now'), isToday)
      assert.equal(view.includes('data-a="go2"'), isToday)
      assert.equal((view.match(/₹70/g) || []).length, Number(isToday))
      assert.equal(view.includes('Available only on ' + site[i].day), !isToday)
    }
  }
})
test('The kitchen changes day at midnight in Bengaluru across a week and a year boundary', () => {
  const e = setup()
  assert.equal(e("weekday(serviceDate(new Date('2026-12-27T18:29:59Z')))"), 6)
  assert.equal(e("weekday(serviceDate(new Date('2026-12-27T18:30:00Z')))"), 0)
  e("serviceDay=serviceDate(new Date('2026-12-31T18:30:00Z')); today=weekday(serviceDay)")
  assert.equal(e('dateFor(0)'), '28 December')
  assert.equal(e('dateFor(4)'), '1 January')
})
test('A quantity change adds one meal price and keeps one delivery fee', () => {
  const evaluate = setup()
  assert.equal(evaluate('qty=1;total()'), 80)
  assert.equal(evaluate('qty=2;total()'), 150)
  assert.equal(evaluate('qty=6;total()'), 430)
})
