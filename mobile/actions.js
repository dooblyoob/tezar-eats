const dialog = document.querySelector('dialog'),
  content = dialog.querySelector('section')
function modal(title, desc, action = 'Done', fn = null, form = '') {
  content.innerHTML =
    '<h2>' + title + '</h2><p>' + desc + '</p>' + form + '<button type="submit">' + action + '</button>'
  dialog.querySelector('form').onsubmit = (e) => {
    e.preventDefault()
    if (fn) fn()
    dialog.close()
  }
  dialog.showModal()
  content.querySelector('input,select,button')?.focus()
}
function rotate(deg) {
  let rotor = root.querySelector('#rotor'),
    markers = root.querySelector('#markers')
  if (!rotor) return
  rotor.setAttribute('transform', 'rotate(' + deg + ' 195 282)')
  markers.setAttribute('transform', 'rotate(' + deg + ' 195 282)')
  for (const dot of markers.querySelectorAll('[data-a] > g')) {
    const ring = dot.querySelector('circle')
    if (ring)
      dot.setAttribute(
        'transform',
        'rotate(' + -deg + ' ' + ring.getAttribute('cx') + ' ' + ring.getAttribute('cy') + ')',
      )
  }
}
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180
let frame,
  drag = null,
  suppress = false
function choose(i, full = false, drift = 0) {
  cancelAnimationFrame(frame)
  spot = i
  const from = angle
  let d = wrap(data[i][5] - angle - drift) + drift
  if (full) d -= 360
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    angle = from + d
    draw(1)
    return
  }
  draw(1)
  let start = performance.now()
  const move = (now) => {
    if (screen !== 1) return
    let p = Math.max(0, Math.min((now - start) / (full ? 990 : 490), 1))
    angle = from + d * (1 - (1 - p) ** 3)
    rotate(angle)
    if (p < 1) frame = requestAnimationFrame(move)
  }
  frame = requestAnimationFrame(move)
}
// Re-check the kitchen date on resume and immediately before checkout.
function refreshServiceDay() {
  const now = serviceDate()
  if (+now === +serviceDay) return false
  serviceDay = now
  today = weekday(now)
  cancelAnimationFrame(frame)
  selectDay(today)
  if (dialog.open) dialog.close()
  draw(screen === 2 ? 1 : screen)
  return true
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshServiceDay()
})
setInterval(refreshServiceDay, 30000)

function run(a) {
  if (refreshServiceDay()) return
  if (a === 'week') {
    cancelAnimationFrame(frame)
    draw(6)
    return
  }
  if (/^day[0-6]$/.test(a)) {
    cancelAnimationFrame(frame)
    selectDay(Number(a.slice(3)))
    draw(1)
    return
  }
  if (a === 'place' && (screen !== 2 || menuDay !== today)) return

  if (!a) return
  if (a.startsWith('go')) {
    draw(+a.slice(2))
    return
  }
  if (a.startsWith('spot')) {
    choose(+a.slice(4))
    return
  }
  if (a.startsWith('stage')) {
    stopReel()
    stage = +a.slice(5)
    draw(3)
    return
  }
  if (a.startsWith('slot')) {
    slot = +a.slice(4)
    draw()
    return
  }
  if (a.startsWith('bulk')) {
    bulk = +a.slice(4)
    draw()
    return
  }
  if (/^add\d+$/.test(a)) {
    topup = +a.slice(3)
    draw()
    return
  }
  if (a.startsWith('method')) {
    method = +a.slice(6)
    draw()
    return
  }
  switch (a) {
    case 'reel':
      toggleReel()
      break
    case 'ev':
    case 'stove':
      window.open(
        a === 'ev' ? 'https://tezarelectric.com/' : 'https://www.amazon.in/dp/B0HM86LXL3',
        '_blank',
        'noopener,noreferrer',
      )
      break
    case 'wallet':
      walletSource = screen
      draw(5)
      break
    case 'spin':
      choose((spot + 1) % data.length, true)
      break
    case 'minus':
      qty = Math.max(1, qty - 1)
      draw()
      break
    case 'plus':
      qty++
      draw()
      break
    case 'video':
      showVideo()
      break
    case 'amount':
      modal(
        'Add money',
        'Try a top-up amount. This demo uses no real funds.',
        'Set amount',
        () => {
          topup = +content.querySelector('input').value
          draw()
        },
        '<input type="number" aria-label="Amount in rupees" min="1" max="99999" step="1" required value="' +
          topup +
          '">',
      )
      break
    case 'topup':
      modal(
        'Preview top-up',
        'Add ' +
          price(topup) +
          ' to the demo balance using ' +
          (method ? 'a card' : 'UPI') +
          '? No payment will be taken.',
        'Add demo funds',
        () => {
          credit += topup
          draw()
        },
      )
      break
    case 'address':
      modal(
        'Delivery address',
        'This prototype is for Prestige Jindal City. Use sample details only.',
        'Use address',
        () => {
          const fields = content.querySelectorAll('input')
          tower = fields[0].value.trim()
          flat = fields[1].value.trim()
          place = 'Tower ' + tower + ', Flat ' + flat
          draw()
        },
        '<label>Tower<input maxlength="4" autocomplete="off" placeholder="Tower number" required pattern=".*\\S.*"></label><label>Flat<input maxlength="6" autocomplete="off" placeholder="Flat number" required pattern=".*\\S.*"></label>',
      )
      content.querySelectorAll('input')[0].value = tower
      content.querySelectorAll('input')[1].value = flat
      break
    case 'payment':
      modal(
        'Payment method',
        'Choose how you’d pay. This preview never collects payment details.',
        'Use method',
        () => {
          pay = +content.querySelector('select').value
          draw()
        },
        '<select aria-label="Payment method">' +
          ['Cash on delivery', 'Tezar wallet · ' + price(credit), 'UPI']
            .map(
              (x, i) =>
                '<option value="' + i + '" ' + (pay === i ? 'selected' : '') + '>' + x + '</option>',
            )
            .join('') +
          '</select>',
      )
      break
    case 'rice':
      modal(
        'Meal preference',
        'Full rice replaces the two chapatis with extra rice. The side gravy stays.',
        'Save preference',
        () => {
          rice = +content.querySelector('select').value
          draw()
        },
        '<select aria-label="Meal preference"><option value="0">Rice + 2 chapatis</option><option value="1" ' +
          (rice ? 'selected' : '') +
          '>Full rice</option></select>',
      )
      break
    case 'place':
      if (bulk) {
        modal(
          'Bulk request',
          qty +
            ' thalis at ' +
            price(70) +
            ' each, plus ₹10 demo delivery. The kitchen would confirm the date, quantity and time before payment. This preview sends nothing.',
          'Back to order',
        )
        break
      }
      if (pay === 1 && credit < total()) {
        modal(
          'Add demo funds',
          'This order needs ' + price(total()) + '. Your demo wallet has ' + price(credit) + '.',
          'Open wallet',
          () => run('wallet'),
        )
        break
      }
      if (pay === 1) credit -= total()
      paid = total()
      placed = true
      recentOrder = { paid, qty, slot, pay, place }
      if (slowMotion.matches) {
        stage = 2
        draw(3)
      } else playReel()
      break
    case 'about':
      modal(
        'How we keep it ₹70',
        'We cook one vegetarian menu a day, buy vegetables for the batch and take orders directly. Grouping deliveries by tower keeps routes short. The preview adds one ₹10 example delivery fee per drop.',
        'View menu',
        () => draw(1),
      )
      break
    case 'help':
      modal(
        'Help & support',
        'This is a design preview. The kitchen’s contact number and support channel will appear here when confirmed.',
      )
      break
    case 'profile':
      modal(
        'Guest profile',
        'Choose a demo name for this session.',
        'Save',
        () => {
          guestName = content.querySelector('input').value.trim()
          draw()
        },
        '<label>Display name<input maxlength="10" autocomplete="off" placeholder="Guest profile"></label>',
      )
      content.querySelector('input').value = guestName
      break
  }
}
// One local image per day. Keep the large data URL out of each thumbnail's markup.
function cachePlateImages() {
  for (const { art } of week) {
    if (!assets[art].startsWith('data:')) continue
    const encoded = assets[art].split(',')[1]
    const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
    assets[art] = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }))
  }
}
cachePlateImages()

function showVideo() {
  const film = document.querySelector('#film'),
    v = film.querySelector('video')
  v.src = assets.film
  film.hidden = false
  v.currentTime = 0
  v.play().catch(() => {})
}
function hideVideo() {
  let film = document.querySelector('#film')
  film.hidden = true
  film.querySelector('video').pause()
}
document.querySelector('#film button').onclick = hideVideo
document.querySelector('#film video').onended = hideVideo
document.addEventListener('click', (e) => {
  if (e.pointerType === 'touch' && e.target.closest('#screen') && e.detail) return
  if (suppress && e.detail && e.target.closest('#screen')) {
    suppress = false
    return
  }
  const act = e.target.closest('[data-a]')
  if (act) run(act.dataset.a)
  const go = e.target.closest('[data-page]')
  if (go) run('go' + go.dataset.page)
})
document.addEventListener('keydown', (e) => {
  root.classList.add('keyboard')
  if (e.key === 'Escape') {
    if (screen === 6) draw(1)
    else hideVideo()
  }
  if (dialog.open) return
  if (e.target.dataset.a && ['Enter', ' '].includes(e.key)) {
    e.preventDefault()
    let a = e.target.dataset.a
    run(a)
    if (!dialog.open)
      (root.querySelector('[data-a="' + a + '"]') || root.querySelector('[data-a]'))?.focus()
  }
  if (screen === 1 && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    choose((spot + (e.key === 'ArrowLeft' ? data.length - 1 : 1)) % data.length)
    root.querySelector('[data-a="spot' + spot + '"]')?.focus()
  }
})
let touchAction = null
root.addEventListener('pointerdown', (e) => {
  root.classList.remove('keyboard')
  if (e.isPrimary && e.pointerType === 'touch')
    touchAction = { action: e.target.closest('[data-a]')?.dataset.a, x: e.clientX, y: e.clientY }
})
root.addEventListener('pointercancel', () => {
  touchAction = null
})
root.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'touch' || !e.isPrimary || !touchAction) return
  let step = touchAction
  touchAction = null
  if (step.action && !suppress && Math.hypot(e.clientX - step.x, e.clientY - step.y) < 9)
    run(step.action)
})
function point(e) {
  let p = new DOMPoint(e.clientX, e.clientY).matrixTransform(root.getScreenCTM().inverse())
  return { x: p.x - 195, y: p.y - 282, a: (Math.atan2(p.y - 282, p.x - 195) * 180) / Math.PI }
}
root.addEventListener('pointerdown', (e) => {
  suppress = false
  if (screen !== 1 || e.button !== 0 || !e.isPrimary) return
  const p = point(e)
  if (Math.hypot(p.x, p.y) > 158) return
  cancelAnimationFrame(frame)
  drag = { ...p, id: e.pointerId, t: e.timeStamp, v: 0, center: Math.hypot(p.x, p.y) < 37 }
  e.target.setPointerCapture(e.pointerId)
})
root.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return
  let p = point(e)
  if (!suppress && Math.hypot(p.x - drag.x, p.y - drag.y) < 4) return
  suppress = true
  const delta = drag.center ? (drag.x - p.x) * 0.85 : wrap(p.a - drag.a)
  drag.v = 0.6 * drag.v + (0.4 * delta) / Math.max(8, e.timeStamp - drag.t)
  angle += delta
  rotate(angle)
  Object.assign(drag, p, { t: e.timeStamp })
})
function endSpin(e) {
  if (!drag || drag.id !== e.pointerId) return
  let d = e.timeStamp - drag.t > 100 ? 0 : Math.max(-320, Math.min(320, drag.v * 180))
  drag = null
  if (!suppress) return
  const distance = (i) => Math.abs(wrap(angle + d - data[i][5]))
  choose(
    data.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), 0),
    false,
    d,
  )
}
root.addEventListener('pointerup', endSpin)
root.addEventListener('pointercancel', endSpin)
draw()
