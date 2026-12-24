const C = {
  paper: '#fffcf5',
  ink: '#192a21',
  green: '#0b522f',
  bright: '#137044',
  leaf: '#1d7641',
  mint: '#e6f1e5',
  light: '#f1f3e9',
  gold: '#ffbe36',
  warm: '#fff0cc',
  stone: '#f6f2e8',
  muted: '#5a665e',
  grey: '#7b837a',
  line: '#e2e4d8',
  white: '#ffffff',
}
const W = 390,
  H = 844
const { ink, green, bright, leaf, paper, mint, light, gold, warm, stone, muted, grey, line, white } = C
const names = ['Home', 'Menu', 'Review order', 'Tracking', 'Profile', 'Wallet', 'Weekly menu']

let screen = 0,
  spot = 0,
  angle = 0,
  qty = 1,
  slot = 0,
  rice = 0,
  bulk = 0,
  pay = 0,
  placed = false,
  pickup = 'Prestige Jindal City',
  place = '',
  topup = 80,
  credit = 0,
  paid = 0,
  method = 0,
  walletSource = 4,
  stage = 2
let recentOrder = null,
  guestName = '',
  tower = '',
  flat = ''
const label = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
let seq = 0
const id = () => 'id' + ++seq
const rect = (x, y, w, h, fill, r = 0, stroke = 'none', sw = 1, extra = '') =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  sw +
  '" ' +
  extra +
  '/>'
const circle = (x, y, r, fill, stroke = 'none', sw = 1, extra = '') =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  sw +
  '" ' +
  extra +
  '/>'
const path = (d, c, w = 1.6, fill = 'none', extra = '') =>
  '<path d="' +
  d +
  '" fill="' +
  fill +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" stroke-linecap="round" stroke-linejoin="round" ' +
  extra +
  '/>'
const rule = (y, x1 = 20, x2 = 370) => path('M' + x1 + ' ' + y + 'H' + x2, line, 1)
const group = (name, body) => '<g data-group="' + label(name) + '">' + body + '</g>'
const act = (action, hint, child) =>
  '<g role="button" tabindex="0" data-a="' +
  label(action) +
  '" aria-label="' +
  label(hint) +
  '">' +
  child +
  '</g>'
const hit = (action, hint, x, y, w, h) => act(action, hint, rect(x, y, w, h, 'transparent', 5))
const clip = (shape, body) => {
  let i = id()
  return (
    '<defs><clipPath id="' +
    i +
    '">' +
    shape +
    '</clipPath></defs><g clip-path="url(#' +
    i +
    ')">' +
    body +
    '</g>'
  )
}
const pic = (key, x, y, w, h, align = 'xMidYMid slice', ext = '') =>
  '<image width="' +
  w +
  '" height="' +
  h +
  '" x="' +
  x +
  '" y="' +
  y +
  '" preserveAspectRatio="' +
  align +
  '" href="' +
  assets[key] +
  '" ' +
  ext +
  '/>'
const t = (
  s,
  x,
  y,
  size = 14,
  weight = 500,
  color = ink,
  anchor = 'start',
  track = size > 22 ? -0.7 : size < 12 ? 0 : -0.18,
) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" font-size="' +
  size +
  '" font-weight="' +
  weight +
  '" text-anchor="' +
  anchor +
  '" letter-spacing="' +
  track +
  '" fill="' +
  color +
  '">' +
  label(s) +
  '</text>'
const mid = (s, x, y, z, w, c, space) => t(s, x, y, z, w, c, 'middle', space)
const end = (s, x, y, z, w, c, space) => t(s, x, y, z, w, c, 'end', space)
const ico = (name, x, y, size = 20, c = ink, width = 1.9) =>
  '<g transform="translate(' +
  x +
  ' ' +
  y +
  ') scale(' +
  size / 24 +
  ')" fill="none" stroke="' +
  c +
  '" stroke-width="' +
  width +
  '" stroke-linecap="round" stroke-linejoin="round">' +
  icons[name] +
  '</g>'
const play = (x, y, r = 18) =>
  circle(x, y, r, white) + path('M' + (x - 4) + ' ' + (y - 6) + 'l10 6-10 6Z', green, 1.6, green)
const back = (name, go) =>
  act(
    'go' + go,
    'Back',
    circle(38, 69, 19, white, line) +
      ico('ArrowLeft', 28, 59, 20, ink) +
      rect(15, 45, 46, 47, 'transparent'),
  ) + t(name, 70, 78, 24, 700)
const arrow = (x, y) => ico('ChevronRight', x, y, 17, muted)
const status = () =>
  group(
    'Status bar',
    t('9:41', 26, 25, 14, 600, ink) +
      [0, 1, 2, 3].map((a) => rect(297 + 4.5 * a, 23 - 3 * a, 3.3, 3 + 3 * a, ink, 1)).join('') +
      ico('Wifi', 321, 10, 18, ink, 2.5) +
      rect(345, 14, 21, 11, 'none', 3, ink, 1) +
      rect(347, 16, 16, 7, ink, 1.5) +
      rect(367.5, 17.5, 1.6, 4, ink, 0.8),
  )
const nav = (active) =>
  group(
    'Bottom navigation',
    rect(0, 757, 390, 87, white) +
      rule(757, 0, 390) +
      [
        ['Home', 'House', 0],
        ['Menu', 'Utensils', 1],
        ['Orders', 'ShoppingCart', placed ? 3 : 2],
        ['Profile', 'UserRound', 4],
      ]
        .map(([title, icon, target], i) => {
          let x = 49 + 97 * i,
            sel = i === active,
            c = sel ? green : '#67736b'
          return act(
            'go' + target,
            title,
            rect(x - 46, 760, 92, 67, 'transparent') +
              (sel ? rect(x - 23, 766, 46, 30, mint, 16) : '') +
              ico(icon, x - 10.5, 770.5, 21, c, sel ? 2.25 : 1.8) +
              mid(title, x, 812, 11.5, sel ? 600 : 500, c),
          )
        })
        .join('') +
      rect(133, 832, 124, 4.2, ink, 3),
  )
const cta = (y, txt, action, amt = '', icon = 'ArrowRight') =>
  act(
    action,
    txt,
    rect(20, y, 350, 55, green, 17) +
      (amt
        ? t(txt, 40, y + 34, 17, 600, white) +
          end(amt, 326, y + 34, 17, 600, white) +
          ico(icon, 334, y + 17, 20, white, 2.15)
        : mid(txt, 180, y + 34, 17, 600, white) + ico(icon, 258, y + 17, 21, white, 2.1)),
  )
const mark = (x, y, r) => pic('mark', x - r, y - r, r * 2, r * 2, 'xMidYMid meet')
const veg = (x, y) => rect(x, y, 15, 15, 'none', 2, bright, 1.4) + circle(x + 7.5, y + 7.5, 4, bright)
const definitions = () =>
  '<defs><linearGradient id="sky"><stop stop-color="#e6f2f3"/><stop offset=".36" stop-color="#e6f2f3" stop-opacity=".82"/><stop offset=".68" stop-color="#e6f2f3" stop-opacity="0"/></linearGradient><linearGradient id="fade"><stop stop-color="#101c10" stop-opacity=".91"/><stop offset=".69" stop-color="#091407" stop-opacity=".06"/><stop offset="1" stop-color="#091407" stop-opacity=".05"/></linearGradient><filter id="shade" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5.5" flood-color="#3b2817" flood-opacity=".26"/></filter></defs>'
const bowl = (x, y, r, art = week[today].art) =>
  '<g filter="url(#shade)">' +
  clip(circle(x, y, r, white), pic(art, x - r, y - r, 2 * r, 2 * r)) +
  '</g>'
const walletButton = (x, y) =>
  act(
    'wallet',
    'Open wallet',
    circle(x, y, 19, white, line) +
      ico('Wallet', x - 10, y - 10, 20, green) +
      rect(x - 21, y - 21, 42, 42, 'transparent'),
  )

function home() {
  const hero = group(
    'Delivery and account',
    circle(31, 59, 12, gold) +
      ico('Zap', 23.5, 51.5, 15, ink, 2.3) +
      t(slot ? 'Dinner · 7:30–9:00 PM' : 'Lunch · 12:30–2:00 PM', 51, 65, 16, 700) +
      ico('MapPin', 19, 77, 15, green) +
      t('Prestige Jindal City', 40, 89, 12.5, 500, muted) +
      ico('ChevronDown', 167, 77, 15, muted) +
      hit('address', 'Delivery address', 14, 43, 227, 56) +
      walletButton(300, 70) +
      act(
        'go4',
        'Profile',
        circle(350, 70, 20, mint) +
          ico('CircleUserRound', 338, 58, 24, green) +
          rect(327, 47, 46, 46, 'transparent'),
      ),
  )
  const poster = group(
    'Video banner • poster',
    clip(
      rect(18, 110, 354, 172, white, 21),
      pic('kitchen', 18, 110, 354, 172, 'xMidYMid slice') + rect(18, 110, 354, 172, 'url(#fade)'),
    ) +
      t('Inside our', 38, 157, 26, 700, white) +
      t('kitchen', 38, 186, 26, 700, white) +
      play(54, 224, 16) +
      t('Play video', 80, 229, 13, 600, white) +
      rect(164, 266, 18, 4, gold, 2) +
      [191, 201, 211, 221].map((x) => circle(x, 268, 2.3, '#ffffffc0')).join('') +
      hit('video', 'Play silent kitchen preview', 17, 108, 356, 174),
  )
  const eats = group(
    'Tezar Eats • menu shortcut',
    clip(
      rect(18, 297, 171, 198, white, 19),
      rect(18, 297, 171, 198, green) +
        circle(99, 483, 114, 'none', '#37744e', 1) +
        circle(99, 483, 104, 'none', '#37744e', 1) +
        bowl(102, 462, 91),
    ) +
      t('Tezar Eats', 33, 328, 18, 700, white) +
      t('Today’s thali', 33, 348, 12, 500, '#ecf1db') +
      circle(165, 322, 13, gold) +
      ico('ArrowUpRight', 157, 314, 16, ink, 2.3) +
      hit('go1', 'Tezar Eats menu', 18, 297, 171, 198),
  )
  const scoot = group(
    'Tezar EV • product link',
    clip(
      rect(201, 297, 171, 93, white, 18),
      pic('ev', 161, 297, 235, 93, 'none') + rect(201, 297, 171, 93, 'url(#sky)'),
    ) +
      t('Tezar EV', 213, 322, 14, 700, ink) +
      circle(226, 364, 12, white) +
      ico('ArrowUpRight', 218, 356, 16, ink, 2.2) +
      hit('ev', 'Tezar EV website', 201, 297, 171, 93),
  )
  const stove = group(
    'Tezar Electric • cooktop link',
    clip(
      rect(201, 402, 171, 93, white, 18),
      rect(201, 402, 171, 93, '#fceac7') +
        '<g transform="rotate(-12 342 458)" style="mix-blend-mode:multiply">' +
        pic('stove', 299, 422, 87, 70, 'xMidYMid meet') +
        '</g>',
    ) +
      t('Tezar Electric', 213, 427, 14, 700, ink) +
      t('Infrared cooktop', 213, 445, 10.5, 500, ink) +
      circle(226, 472, 12, white) +
      ico('ArrowUpRight', 218, 464, 16, ink, 2.2) +
      hit('stove', 'Tezar Electric infrared cooktop listing', 201, 402, 171, 93),
  )
  const details = group(
    'About the kitchen',
    mark(39, 544, 20) +
      pic('wordmark', 66, 527, 82, 34, 'xMidYMid meet') +
      rule(544, 167, 370) +
      t('One daily menu.', 20, 601, 26, 700) +
      t('A fresh vegetarian thali for ' + price(unitPrice) + ', cooked for', 20, 630, 14, 400, muted) +
      t('lunch and dinner at Prestige Jindal City.', 20, 651, 14, 400, muted) +
      ico('Leaf', 20, 672, 17, bright) +
      t('100% veg', 43, 686, 12, 600, green) +
      ico('CookingPot', 126, 671, 18, bright) +
      t('Fresh daily', 149, 686, 12, 600, green) +
      ico('Bike', 247, 671, 18, bright) +
      t('Local delivery', 270, 686, 12, 600, green) +
      act(
        'about',
        'How we keep it ₹70',
        t('How we keep it ₹70', 20, 728, 14, 600, green) +
          ico('ArrowRight', 166, 714, 18, green) +
          rect(16, 698, 175, 47, 'transparent'),
      ),
  )
  return hero + poster + eats + scoot + stove + details
}

function weeklyMenu() {
  const head = group(
    'Weekly menu header',
    back('Weekly menu', 1) + t('Choose a day to explore its thali.', 21, 115, 14, 400, muted),
  )
  const days = week
    .map(({ day, art, items }, i) => {
      const y = 137 + i * 86,
        active = i === today
      const suffix = i === 4 ? ' · Special' : i === 6 ? ' · Feast' : ''
      const subtitle = items[0][0] + suffix
      const date = dateFor(i)
      return group(
        day,
        act(
          'day' + i,
          day + ', ' + date + (active ? ', today' : '') + ', ' + subtitle,
          (active
            ? rect(16, y, 358, 81, mint, 17)
            : i === today - 1 || i === 6
              ? ''
              : rule(y + 83, 94, 368)) +
            bowl(53, y + 40, 30, art) +
            t(day, 99, y + 32, 16, 600, ink) +
            t(subtitle, 99, y + 56, 12.4, 400, muted) +
            (active
              ? rect(267, y + 13, 67, 26, green, 13) + mid('Today', 300.5, y + 31, 12, 600, white)
              : end(date, 334, y + 31, 11.5, 500, muted)) +
            ico('ChevronRight', 344, y + 31, 18, green) +
            rect(16, y, 358, 81, 'transparent'),
        ),
      )
    })
    .join('')
  return head + days
}

function menu() {
  const isToday = menuDay === today
  const { day: name, art } = week[menuDay]
  const day = group(
    'Day and weekly menu',
    t(name + '’s thali', 20, 80, name === 'Wednesday' ? 21.5 : 24, 700, ink, 'start', -0.7) +
      veg(21, 96) +
      t('100% veg', 43, 108, 12, 600, green) +
      circle(115, 104, 2.2, '#ac862f') +
      t((isToday ? 'Today, ' : '') + dateFor(menuDay), 126, 108, 12, 500, muted) +
      act(
        'week',
        'Weekly menu',
        rect(244, 49, 126, 42, warm, 14) +
          ico('CalendarDays', 254, 61, 18, green, 2) +
          t('Weekly menu', 279, 74, 12.25, 600, green),
      ),
  )
  const photo = group(
    'Steel thali • drag to spin',
    '<g id="rotor" transform="rotate(' + angle + ' 195 282)">' + bowl(195, 282, 147, art) + '</g>',
  )
  const markers = data.map((item) => item.slice(6))
  const focus = group(
    'Dish selectors',
    '<g id="markers" transform="rotate(' +
      angle +
      ' 195 282)">' +
      markers
        .map(([x, y], i) =>
          act(
            'spot' + i,
            data[i][0],
            '<g transform="rotate(' +
              -angle +
              ' ' +
              x +
              ' ' +
              y +
              ')">' +
              circle(x, y, 12.5, '#ffffff64') +
              circle(x, y, 10, i === spot ? green : white) +
              ico(i === spot ? 'Check' : 'Plus', x - 6, y - 6, 12, i === spot ? white : green, 3) +
              circle(x, y, Math.min(i === 3 ? 37 : 26, Math.max(21, markers[i][2])), 'transparent') +
              '</g>',
          ),
        )
        .join('') +
      '</g>',
  )
  const spin = group(
    'Spin gesture',
    path('M34 315Q12 249 55 193', bright, 1.3, 'none', 'stroke-dasharray="3 5"') +
      path('M45 195L56 191 55 203', green, 1.7) +
      path('M355 246Q379 309 335 367', bright, 1.3, 'none', 'stroke-dasharray="3 5"') +
      path('M345 365L334 369 335 357', green, 1.7) +
      ico('RotateCw', 97, 437, 16, green) +
      t('Drag to spin or tap a dish', 119, 450, 12, 500, green) +
      hit('spin', 'Spin the thali', 42, 425, 306, 30),
  )
  const tabs = group(
    'Dish thumbnails',
    data
      .map((d, i) => {
        const cols = Math.ceil(data.length / 2),
          n = i < cols ? cols : data.length - cols,
          cell = 356 / n
        const x = 17 + cell * ((i % cols) + 0.5),
          y = 480 + Math.floor(i / cols) * 68
        const [cx, cy] = markers[i]
        const zoom = 18 / markers[i][2]
        const photo = clip(
          circle(x, y, 18, white),
          pic(art, x - (cx - 48) * zoom, y - (cy - 135) * zoom, 294 * zoom, 294 * zoom),
        )
        return (
          circle(x, y, 21.5, paper, i === spot ? leaf : line, i === spot ? 2 : 1) +
          photo +
          mid(d[1], x, y + 36, 10.7, i === spot ? 700 : 500, i === spot ? green : ink) +
          hit('spot' + i, d[0], x - cell / 2 + 1, y - 23, cell - 2, 66)
        )
      })
      .join(''),
  )
  const detail = group(
    'Selected dish',
    rule(596) +
      t(data[spot][0], 20, 624, 20, 700) +
      t(data[spot][3], 20, 646, 13, 400, muted) +
      t(data[spot][4], 20, 666, 13, 400, muted),
  )
  return (
    day +
    photo +
    focus +
    spin +
    tabs +
    detail +
    group(
      'Order action',
      isToday
        ? cta(687, 'Order now', 'go2', price(unitPrice))
        : '<g role="status" aria-disabled="true">' +
            rect(20, 687, 350, 55, mint, 17) +
            mid('Available only on ' + name, 195, 721, 16, 600, green) +
            '</g>',
    )
  )
}
function segments(y, options, value, action, h = 40) {
  const w = 350 / options.length
  return (
    rect(20, y, 350, h, stone, 13, line) +
    options
      .map((s, i) =>
        act(
          action + i,
          s,
          (value === i ? rect(23 + w * i, y + 3, w - 6, h - 6, green, 10) : '') +
            mid(
              s,
              20 + w * (i + 0.5),
              y + h / 2 + 4.5,
              13,
              value === i ? 600 : 500,
              value === i ? white : muted,
            ) +
            rect(20 + w * i, y, w, h, 'transparent'),
        ),
      )
      .join('')
  )
}
function checkout() {
  const a = group(
    'Order type',
    back('Review order', 1) + segments(105, ['Regular order', 'Bulk request'], bulk, 'bulk'),
  )
  const b = group(
    'Meal and quantity',
    bowl(53, 198, 31) +
      t(week[today].day + '’s thali', 98, 190, 16, 600) +
      t(price(unitPrice) + ' per meal', 98, 212, 12.5, 500, muted) +
      rect(261, 177, 109, 40, mint, 13) +
      ico('Minus', 270, 188, 18, green) +
      ico('Plus', 344, 188, 18, green) +
      mid(qty, 315, 203, 16, 600, green) +
      hit('minus', 'Remove one meal', 258, 173, 39, 48) +
      hit('plus', 'Add one meal', 333, 173, 42, 48) +
      act(
        'rice',
        'Change meal preference',
        t(rice ? 'Full rice' : 'Rice + 2 chapatis', 21, 258, 14, 500, ink) +
          end('Change', 348, 258, 13, 600, green) +
          arrow(352, 244) +
          rect(18, 232, 354, 39, 'transparent'),
      ) +
      rule(282),
  )
  const c = group(
    'Address and meal time',
    ico('MapPin', 20, 304, 21, green) +
      t(pickup, 51, 320, 15, 600) +
      t(place || 'Add tower and flat number', 51, 341, 12.5, 400, muted) +
      arrow(351, 313) +
      hit('address', 'Edit delivery address', 18, 286, 354, 62) +
      ['Lunch', 'Dinner']
        .map((name, i) => {
          const x = 20 + 180 * i
          return act(
            'slot' + i,
            name,
            rect(
              x,
              359,
              170,
              62,
              slot === i ? mint : white,
              14,
              slot === i ? green : line,
              slot === i ? 1.3 : 1,
            ) +
              ico(i === 0 ? 'Sun' : 'Moon', x + 12, 372, 18, green) +
              t(name, x + 38, 387, 14, 600, green) +
              t(i === 0 ? '12:30–2:00 PM' : '7:30–9:00 PM', x + 38, 406, 12, 500, muted),
          )
        })
        .join(''),
  )
  const d = group(
    'Billing breakdown',
    t('Bill details', 20, 461, 18, 700) +
      t('Thali × ' + qty, 20, 489, 13, 500, muted) +
      end(price(unitPrice * qty), 370, 489, 13, 500) +
      t('Packing', 20, 513, 13, 500, muted) +
      end('Included', 370, 513, 13, 500, green) +
      t('Delivery (demo)', 20, 537, 13, 500, muted) +
      end(price(fee), 370, 537, 13, 500) +
      path('M20 553H370', line, 1.1, 'none', 'stroke-dasharray="4 4"') +
      t(bulk ? 'Total if approved' : 'Total', 20, 580, 17, 700) +
      end(price(total()), 370, 580, 18, 700) +
      rule(600),
  )
  const e = group(
    'Payment and confirmation',
    ico(
      bulk ? 'Phone' : pay === 0 ? 'Banknote' : pay === 1 ? 'Wallet' : 'Smartphone',
      20,
      620,
      24,
      green,
    ) +
      t(
        bulk ? 'Kitchen approval required' : ['Cash on delivery', 'Tezar wallet', 'UPI'][pay],
        55,
        637,
        14,
        600,
      ) +
      (!bulk
        ? end('Change', 349, 637, 13, 600, green) +
          arrow(352, 623) +
          hit('payment', 'Choose payment method', 14, 603, 360, 48)
        : '') +
      t(
        bulk
          ? 'Pay only after the kitchen confirms your request.'
          : 'Preview only. No order or payment will be sent.',
        20,
        665,
        12,
        400,
        muted,
      ) +
      cta(687, bulk ? 'Review request' : 'Place order', 'place', price(total())),
  )
  return a + b + c + d + e
}

let reelTimer = null,
  reel = false,
  paused = false,
  remaining = 4000,
  startTime = 0
const slowMotion = matchMedia('(prefers-reduced-motion:reduce)')
function stopReel() {
  clearTimeout(reelTimer)
  reel = false
  paused = false
}
function scheduleReel() {
  startTime = performance.now()
  reelTimer = setTimeout(() => {
    if (screen !== 3) return
    if (stage === 3) {
      stopReel()
      draw(3)
    } else playReel(stage + 1)
  }, remaining)
}
function playReel(n = 0) {
  stopReel()
  stage = n
  reel = true
  remaining = 4000
  draw(3)
  scheduleReel()
}
function toggleReel() {
  if (!reel) {
    playReel()
    return
  }
  paused = !paused
  const btn = root.querySelector('[data-a="reel"]')
  btn.querySelector('text').textContent = paused ? 'Resume' : 'Pause'
  btn.setAttribute('aria-label', (paused ? 'Resume' : 'Pause') + ' order preview')
  for (const a of root.getAnimations({ subtree: true })) paused ? a.pause() : a.play()
  if (paused) {
    clearTimeout(reelTimer)
    remaining = Math.max(100, remaining - performance.now() + startTime)
  } else scheduleReel()
}
function tracking() {
  const order = recentOrder || { pay, place, slot, qty, paid: total() }
  let steps = ['Order received', 'Preparing your thali', 'On the way', 'Delivered']
  let captions = [
    'The kitchen has your order.',
    'Cooking and packing your meal.',
    'Your meal is on its way to your flat.',
    'Your meal has been handed over.',
  ]
  return (
    group('Tracking title', back('Track order', 0)) +
    group(
      'Order illustration',
      '<style>' +
        artCSS +
        '</style>' +
        clip(
          rect(18, 108, 354, 223, white, 21),
          '<g transform="translate(18 108)">' + trackingArt(stage) + '</g>',
        ),
    ) +
    group(
      'Delivery window',
      t(stage === 2 ? 'Arriving in 5 minutes' : steps[stage], 20, 373, 24, 700) +
        act(
          'reel',
          reel ? 'Pause order preview' : 'Preview the order from kitchen to door',
          rect(281, 347, 88, 30, warm, 12) +
            mid(reel ? 'Pause' : 'Preview', 325, 367, 12, 600, green) +
            rect(275, 339, 100, 46, 'transparent'),
        ) +
        t(
          (order.slot ? 'Dinner · 7:30–9:00 PM' : 'Lunch · 12:30–2:00 PM') +
            '  ·  ' +
            order.qty +
            ' thali' +
            (order.qty > 1 ? 's' : ''),
          20,
          399,
          13,
          500,
          muted,
        ) +
        rule(416),
    ) +
    group(
      'Delivery stages',
      steps
        .map((a, i) => {
          let y = 445 + i * 56
          return act(
            'stage' + i,
            a,
            (i < 3 ? path('M34 ' + y + 'v56', i < stage ? green : '#ced7ca', 2) : '') +
              circle(
                34,
                y,
                11,
                i < stage ? green : i === stage ? gold : paper,
                i > stage ? '#c2ccbf' : 'none',
                1.6,
              ) +
              (i < stage
                ? ico('Check', 27, y - 7, 14, white, 2.9)
                : i === stage
                  ? circle(34, y, 4, ink)
                  : '') +
              t(a, 59, y + 3, 14.5, 600, i > stage ? grey : ink) +
              t(captions[i], 59, y + 22, 12, 400, muted) +
              rect(20, y - 17, 340, 51, 'transparent'),
          )
        })
        .join(''),
    ) +
    group(
      'Delivery summary',
      rule(662) +
        ico('MapPin', 21, 682, 20, green) +
        t(pickup, 52, 698, 14.5, 600) +
        t(order.place || 'Demo address', 52, 720, 12.5, 400, muted) +
        end(price(order.paid), 369, 697, 17, 700) +
        end(order.pay === 0 ? 'Pay at door' : 'Demo paid', 370, 720, 12, 500, muted),
    )
  )
}

function rings(x, y, h = 170) {
  return clip(
    rect(20, y, 350, h, white, 21),
    rect(20, y, 350, h, green) +
      [...Array(12)].map((_, i) => circle(x, y + 22, 41 + 10 * i, 'none', '#286746', 0.95)).join('') +
      path('M298 ' + (y + h) + 'q4 -65 89 -92q-6 61 -89 92Z', 'none', 0, '#286545') +
      path('M291 ' + (y + h + 4) + 'l96 -94', '#478058', 1.4),
  )
}
function profile() {
  const list = [
    ['ReceiptText', 'My orders', 'go3'],
    ['MapPin', 'Delivery address', 'address'],
    ['Utensils', 'Meal preference', 'rice'],
    ['MessageCircleQuestion', 'Help & support', 'help'],
    ['Info', 'About Tezar Eats', 'about'],
  ]
  return (
    group('Profile title', t('Profile', 20, 80, 27, 700) + walletButton(350, 70)) +
    group(
      'Guest details',
      circle(55, 152, 35, mint) +
        ico('UserRound', 37, 134, 36, green, 1.7) +
        t(guestName || 'Guest profile', 106, 145, 19, 600) +
        t('Prestige Jindal City', 106, 166, 13, 400, muted) +
        act(
          'profile',
          'Edit display name',
          ico('PencilLine', 337, 139, 21, green) + rect(320, 125, 50, 52, 'transparent'),
        ),
    ) +
    group(
      'Wallet shortcut',
      rings(355, 215, 124) +
        ico('Wallet', 40, 235, 21, '#ffce6a') +
        t('Tezar wallet', 70, 252, 15, 600, white) +
        t(price(credit), 40, 299, 29, 700, white) +
        t('Demo balance', 40, 320, 11.5, 500, '#d7ebda') +
        rect(227, 263, 125, 40, gold, 13) +
        mid('Add money', 289, 288, 13, 600, ink) +
        hit('wallet', 'Add money to wallet', 20, 215, 350, 124),
    ) +
    group(
      'Account options',
      list
        .map(([icon, title, action], i) => {
          let y = 388 + i * 64
          return act(
            action,
            title,
            ico(icon, 23, y - 11, 22, green) +
              t(title, 60, y + 5, 15, 500) +
              arrow(349, y - 9) +
              rule(y + 32) +
              rect(15, y - 29, 359, 59, 'transparent'),
          )
        })
        .join(''),
    ) +
    group('Tezar Eats logo', mark(152, 714, 16) + pic('wordmark', 173, 700, 73, 28, 'xMidYMid meet'))
  )
}
function wallet() {
  return (
    group('Wallet title', back('Tezar wallet', walletSource)) +
    group(
      'Balance',
      rings(344, 109, 149) +
        ico('Wallet', 40, 133, 22, '#ffce6a') +
        t('Available balance', 71, 151, 14, 500, white) +
        t(price(credit), 39, 204, 37, 700, white) +
        t('Demo wallet', 41, 236, 12, 500, '#d7ebda') +
        mark(319, 184, 27),
    ) +
    group(
      'Top-up amount',
      t('Add money', 20, 300, 21, 700) +
        t('Enter an amount in rupees', 20, 325, 13, 400, muted) +
        rect(20, 342, 350, 61, white, 15, '#afbfae') +
        t(price(topup), 38, 383, 26, 600) +
        ico('PencilLine', 331, 362, 20, green) +
        hit('amount', 'Type an amount', 20, 342, 350, 61) +
        [80, 160, 400]
          .map((a, i) =>
            act(
              'add' + a,
              'Choose ' + a + ' rupees',
              rect(
                20 + i * 120,
                417,
                110,
                39,
                topup === a ? mint : paper,
                13,
                topup === a ? green : line,
              ) + mid(price(a), 75 + i * 120, 442, 14, 600, topup === a ? green : ink),
            ),
          )
          .join(''),
    ) +
    group(
      'Funding method',
      t('Pay with', 20, 504, 17, 600) +
        ['UPI', 'Debit or credit card']
          .map((v, i) => {
            const y = 541 + i * 51
            return act(
              'method' + i,
              v,
              ico(i ? 'CreditCard' : 'Smartphone', 23, y - 11, 21, green) +
                t(v, 59, y + 5, 14, 500) +
                circle(354, y, 9.5, paper, method === i ? green : '#afbab0', 1.5) +
                (method === i ? circle(354, y, 5.5, green) : '') +
                rule(y + 25) +
                rect(20, y - 23, 350, 47, 'transparent'),
            )
          })
          .join(''),
    ) +
    group(
      'Add money action',
      ico('Info', 21, 642, 16, muted) +
        t('Preview only. No real money will move.', 44, 655, 12.5, 400, muted) +
        cta(687, 'Add money', 'topup', price(topup)),
    )
  )
}
function view(i) {
  seq = 0
  return (
    definitions() +
    group('Warm ivory surface', rect(0, 0, W, H, paper)) +
    status() +
    [home, menu, checkout, tracking, profile, wallet, weeklyMenu][i]() +
    nav([0, 1, 2, 2, 3, 3, 1][i])
  )
}
const root = document.querySelector('#screen')
function draw(i = screen) {
  if (i !== 3) stopReel()
  if (i !== 1 && i !== 6 && menuDay !== today) selectDay(today)
  screen = i
  root.innerHTML = view(i)
  const announcement = document.getElementById('announcement')
  if (announcement)
    announcement.textContent =
      i === 1
        ? week[menuDay].day + '. ' + data[spot][0] + '. ' + data[spot][3] + ' ' + data[spot][4]
        : i === 3
          ? root.querySelector('[data-group="Delivery window"] text').textContent
          : names[i]
  document.title = names[i] + ' · Tezar Eats'
  document
    .querySelectorAll('[data-page]')
    .forEach((b) => b.classList.toggle('active', Number(b.dataset.page) === (i === 6 ? 1 : i)))
}
