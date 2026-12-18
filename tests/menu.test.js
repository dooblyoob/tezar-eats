import test from 'node:test'
import assert from 'node:assert/strict'
import { bill, kitchen, matchZone, menu, money, plans, spots, validArea, thaliItems, extras } from '../src/menuData.js'

test('each day has seven selectable dishes and service details', () => {
  assert.equal(new Set(menu.map(day => day.day)).size, 7)
  assert.equal(spots.length, 7)
  for (const day of menu) {
    for (const id of spots) {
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
  assert.equal(menu[2].sides.name, 'Appalam & Lemon Pickle')
  assert.equal(menu[3].crisp, 'fryums')
  assert.equal(menu[4].scoop, 'lemon')
  assert.equal(menu[6].scoop, 'puli')
  assert.deepEqual(menu.filter(day => day.sweet).map(day => day.bonus.art), ['kesari', 'payasam'])
})

test('five selectable courses and the right sides are shown every day', () => {
  for (const day of menu) {
    assert.deepEqual(thaliItems(day).map(d => d.id), ['rice','main','broth','veg','bread'])
    assert.ok(thaliItems(day).every(d => d.name && d.art))
    assert.ok(extras(day).includes(day.sides.name))
    if (day.sweet) assert.ok(extras(day).includes(day.sweet.name))
    assert.ok(thaliItems(day, true)[0].name.includes('extra'))
    assert.ok(!thaliItems(day, true)[4].name.includes('Chapatis'))
  }
})

test('meal prices stay separate from the illustrative charge per stop', () => {
  assert.equal(kitchen.price, 70)
  assert.deepEqual(plans.map(p => bill(p, 1).meals), [70, 420, 1820])
  assert.deepEqual(plans.map(p => bill(p, 1).total), [80, 480, 2080])
  assert.equal(bill(plans[0], 2).total, 150)
  assert.deepEqual(bill(plans[1], 2), {count: 12, meals: 840, drops: 6, delivery: 60, total: 900})
  assert.equal(money(bill(plans[2], 2, false).total), '₹3,640')
  assert.ok(plans.every(plan => bill(plan, 1, false).delivery === 0))
})

test('empty routes allow preview input without asserting coverage', () => {
  assert.ok(validArea('Example Area', []))
  assert.ok(validArea('123456', []))
  for (const invalid of [' ', '12', '1234567', '000000', '!!!!!!']) {
    assert.equal(validArea(invalid, []), false)
  }
  assert.equal(matchZone('123456', []), undefined)
})

test('a configured kitchen only accepts a listed neighbourhood or PIN', () => {
  const zones = [['Example Area', '123456']]
  for (const value of ['123456', 'example area', ' Example Area, 123456 ']) {
    assert.equal(matchZone(value, zones), zones[0])
    assert.ok(validArea(value, zones))
  }
  assert.equal(validArea('Unknown area', zones), false)
  assert.equal(validArea('654321', zones), false)
})
