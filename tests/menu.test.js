import test from 'node:test'
import assert from 'node:assert/strict'
import { kitchen, kitchenDate, menuIndex, nextDate, menu, money, spots, destination, quote, thaliItems, extras } from '../src/menuData.js'

test('all 62 dishes have their own description, ingredients and service details', () => {
  assert.equal(new Set(menu.map(day => day.day)).size, 7)
  assert.deepEqual(menu.map(d => d.dishes.length), [9, 9, 8, 8, 10, 8, 10])
  for (const day of menu) {
    assert.deepEqual(day.spots, spots.filter(id => day[id]))
    assert.equal(new Set(day.dishes.map(id => day[id].note)).size, day.dishes.length)
    assert.equal(day.dishes.includes('bonus'), Boolean(day.sweet))
    assert.ok(day.dishes.includes('chapatis') && day.dishes.includes('gravy'))
    for (const id of day.spots) {
      const item = day[id]
      for (const field of ['name', 'short', 'art', 'note', 'ingredients']) {
        assert.ok(item[field]?.trim(), [day.day, id, field].join(' '))
      }
      assert.equal(item.service.length, 2)
      assert.ok(item.service.every(text => text.trim()))
    }
  }
})

test('the menu keeps the midweek substitutions and both sweet days', () => {
  assert.equal(menu[2].broth.name, 'Boondi Raita')
  assert.equal(menu[2].curd, undefined)
  assert.equal(menu[2].pickle.name, 'Lemon Pickle')
  assert.equal(menu[3].gravy.name, 'Chana Masala')
  assert.equal(menu[3].chapatis.name, 'Soft Tawa Chapatis')
  assert.equal(menu[3].crisp.art, 'fryums')
  assert.equal(menu[4].scoop.art, 'lemon')
  assert.equal(menu[6].scoop.art, 'puli')
  assert.deepEqual(menu.filter(day => day.sweet).map(day => day.bonus.art), ['kesari', 'payasam'])
})

test('order summaries keep five courses including gravy for either preference', () => {
  for (const day of menu) {
    assert.deepEqual(thaliItems(day).map(d => d.id), ['rice','main','broth','veg','bread'])
    assert.ok(thaliItems(day).every(d => d.name && d.art))
    for (const id of ['curd','crisp','pickle']) {
      if (day[id]) assert.ok(extras(day).includes(day[id].short))
    }
    assert.equal(thaliItems(day, true)[4].name, day.gravy.name)
    assert.equal(thaliItems(day)[4].name, '2 Chapatis + ' + day.gravy.name)
    if (day.sweet) assert.ok(extras(day).includes(day.sweet.name))
    assert.ok(thaliItems(day, true)[0].name.includes('extra'))
    assert.ok(!thaliItems(day, true)[4].name.includes('Chapatis'))
  }
})

test('the ₹70 meal price and one demo fee apply to either delivery slot and bulk requests', () => {
  assert.equal(kitchen.price, 70)
  assert.deepEqual(kitchen.hours.map(s => s.label), ['Lunch', 'Dinner'])
  assert.deepEqual(quote(1), { count: 1, food: 70, delivery: 10, total: 80 })
  assert.deepEqual(quote('2'), { count: 2, food: 140, delivery: 10, total: 150 })
  assert.equal(money(quote('40').total), '₹2,810')
  assert.deepEqual(quote(40, false), { count: 40, food: 2800, delivery: 0, total: 2800 })
  for (const qty of ['', '0', '-12', '1.5', 'lots', NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
    assert.equal(quote(qty), null)
  }
})

test('delivery requires a complete address in the launch community', () => {
  const address = {location: 'flat', tower: '4', flat: '1203'}
  assert.equal(destination(address, false), 'Tower 4, Flat 1203, Prestige Jindal City')
  assert.equal(destination(address, true), destination(address, false))
  for (const change of [{location: 'outside'}, {location: 'Malleshwaram'}, {tower: ' '},
    {tower: '0'}, {flat: ''}, {flat: '0000'}, {flat: 'Clubhouse'}, {flat: '???'}]) {
    assert.equal(destination({...address, ...change}, true), '')
  }
})

test('the clubhouse is an option for bulk requests only', () => {
  assert.equal(destination({location: 'clubhouse'}, true), 'Clubhouse, ' + kitchen.community)
  assert.equal(destination({location: 'clubhouse'}, false), '')
})

test('the highlighted menu uses calendar days in India', () => {
  assert.equal(kitchenDate(new Date('2026-12-20T18:29:59Z')), '2026-12-20')
  assert.equal(kitchenDate(new Date('2026-12-20T18:30:00Z')), '2026-12-21')
  assert.equal(menu[menuIndex('2026-12-18')].day, 'Friday')
  assert.equal(menu[menuIndex('2026-12-20')].day, 'Sunday')
  assert.equal(menu[menuIndex('2026-12-21')].day, 'Monday')
})

test('choosing a weekday opens its next calendar date, including today', () => {
  assert.equal(nextDate(4, '2026-12-18'), '2026-12-18')
  assert.equal(nextDate(0, '2026-12-20'), '2026-12-21')
  assert.equal(nextDate(0, '2026-12-31'), '2027-01-04')
  for (let i = 0; i < 7; i++) assert.equal(menuIndex(nextDate(i)), i)
})
