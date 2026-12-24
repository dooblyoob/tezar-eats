const brandSymbol =
  '<g transform="translate(-101 -101)">' +
  '<defs><linearGradient id="bag-leaf" x2=".12" y2="1"><stop stop-color="#68b81c"/><stop offset=".41" stop-color="#45a516"/><stop offset=".68" stop-color="#03461b"/><stop offset="1" stop-color="#003616"/></linearGradient><radialGradient id="bag-rice"><stop stop-color="white"/><stop offset="1" stop-color="#faf9f4"/></radialGradient><radialGradient id="bag-sambar"><stop stop-color="#c48008"/><stop offset="1" stop-color="#a15a00"/></radialGradient><clipPath id="bag-clip"><circle cx="101" cy="101" r="96"/></clipPath><path id="bag-petal" d="M101 100Q93 100 92 93Q90 87 96 89Q102 90 101 100Z"/></defs><g clip-path="url(#bag-clip)"><circle cx="101" cy="101" r="98" fill="url(#bag-leaf)"/><circle cx="101" cy="101" r="93" fill="none" stroke="#eae997" stroke-width="3"/><path d="M-1 131Q94 15 204 132V210H0" fill="#03461b"/><path d="M33 184C48 121 151 113 170 183L164 206H36Z" fill="#fbe2a1" stroke="#0e1312" stroke-width="4"/><g fill="#ad6906"><circle cx="68" cy="157" r="3.2"/><ellipse cx="101" cy="147" rx="3.5" ry="2.3"/><circle cx="100" cy="160" r="2.4"/><circle cx="82" cy="168" r="2.2"/><circle cx="132" cy="154" r="2.8"/><circle cx="144" cy="163" r="2"/><ellipse cx="77" cy="181" rx="3" ry="2.3"/><circle cx="102" cy="186" r="1.8"/><circle cx="130" cy="178" r="1.8"/></g><path d="M58 175h1m59-10h1m-4-13h1m-1 31h1" stroke-linecap="round" stroke="#edbd55" stroke-width="3"/><g stroke="#101a0f" stroke-width="6.5"><circle cx="101" cy="100" r="34" fill="url(#bag-rice)"/><circle cx="100.5" cy="34" r="26.5" fill="#fcbf02"/><circle cx="48" cy="61" r="26.5" fill="url(#bag-sambar)"/><circle cx="153" cy="60" r="26.5" fill="#e68b02"/><circle cx="37" cy="119" r="26.5" fill="#ef8f04"/><circle cx="166" cy="116" r="26.5" fill="#8f4901"/></g><g stroke="#fff" stroke-width="3.6" fill="none"><circle cx="101" cy="100" r="33"/><circle cx="100.5" cy="34" r="26.5"/><circle cx="48" cy="61" r="26.5"/><circle cx="153" cy="60" r="26.5"/><circle cx="37" cy="119" r="26.5"/><circle cx="166" cy="116" r="26.5"/></g><g fill="#45a516"><use href="#bag-petal"/><use href="#bag-petal" transform="rotate(90 101 100)"/><use href="#bag-petal" transform="rotate(180 101 100)"/><use href="#bag-petal" transform="rotate(270 101 100)"/><circle cx="101" cy="33" r="3.4" fill="#4c8b0e"/></g><g fill="#7e8e02" opacity=".7"><circle cx="48" cy="60" r="4"/><circle cx="153" cy="58" r="3.8"/><circle cx="48" cy="114" r="2.7"/><circle cx="30" cy="128" r="2"/><circle cx="45" cy="127" r="1.5"/><circle cx="33" cy="110" r="1.5"/></g></g><circle cx="101" cy="101" r="97" fill="none" stroke="#0e1312" stroke-width="5.4"/>' +
  '</g>'
// Illustrations use the same 354 × 223 viewBox in the app and the SVG exports.
function deliveryArt(i) {
  const pine = '#103e30',
    spruce = '#0b583b',
    leaf = '#268054',
    jade = '#4d9b65',
    olive = '#94b85c',
    pear = '#d6df87',
    sun = '#ffbf32',
    saffron = '#e48824',
    terra = '#c75331',
    rust = '#983724',
    clay = '#b46740',
    wood = '#8c492d',
    cedar = '#683828',
    almond = '#ffe5b7',
    cream = '#fffcf0',
    sky = '#e1ecdc',
    yellow = '#fff1c9',
    pale = '#f8e7c7',
    sand = '#ebcc9d',
    mint = '#bcd4b9'
  const g = (body, tr = '', more = '') =>
    '<g ' + (tr ? 'transform="' + tr + '" ' : '') + more + '>' + body + '</g>'
  const at = (x, y, body, s = 1, rot = 0) =>
    g(body, 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')')
  const shape = (d, fill, stroke = 'none', w = 1.6) => path(d, stroke, w, fill)
  const ln = (d, c, w = 2) => path(d, c, w)
  const r = rect,
    c = circle
  const e = (x, y, rx, ry, f) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"/>'
  const repeat = (n, fn) => Array.from({ length: n }, (_, j) => fn(j)).join('')
  const anim = (type, inside, time = 2, delay = 0, ease = 'ease-in-out') =>
    g(
      inside,
      '',
      'class="move" style="animation:tz' +
        type +
        ' ' +
        time +
        's ' +
        ease +
        ' ' +
        delay +
        's infinite both"',
    )
  const sparkle = (x, y, k, delay = 0) =>
    at(x, y, anim('Spark', shape('M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10', cream), 2, delay), k)
  const emblem = (x, y, k) => at(x, y, brandSymbol, k)
  const bag = (x, y, scale = 1, packing = false) => {
    const straps = ln('M-20 -52V-68A16 16 0 0 1 12 -68V-52', pine, 4)
    const base =
      shape('M-38 -58L17 -58L35 -64L-23 -64Z', wood) +
      shape('M17 -58L35 -64L38 -4L21 1Z', saffron) +
      shape('M27 -59L28 -14L38 -4L26 -8L21 1Z', '#c66c22')
    const front =
      shape('M-38 -58H18L21 1H-42Z', sun) +
      shape('M-38 -58H18V-53H-38Z', '#ffdb6e') +
      shape('M-42 1L-41 -10Q-8 1 20 -13L21 1Z', spruce) +
      shape('M-42 1Q-9 -5 4 1Z', jade)
    return at(
      x,
      y,
      base +
        (packing ? packTray() : straps) +
        front +
        (packing ? straps : ln('M-25 -53V-68A16 16 0 0 1 7 -68V-53', spruce, 3.7)) +
        emblem(-10, -30, 0.157),
      scale,
    )
  }
  const frond = (a, h, f, s) =>
    g(
      shape('M0 0Q-25 -30 0 -76Q21 -40 0 0Z', f) + ln('M0 -6L0 -56', s, 1.4),
      'rotate(' + a + ') scale(' + h / 76 + ')',
    )
  const plant = (x, y, k = 1) =>
    at(
      x,
      y,
      e(2, 0, 36, 5, '#c99669') +
        at(
          0,
          -31,
          anim(
            'Sway',
            frond(-32, 78, leaf, jade) +
              frond(29, 85, jade, leaf) +
              frond(-5, 105, olive, leaf) +
              frond(-56, 60, olive, leaf) +
              frond(57, 59, spruce, jade) +
              frond(9, 70, spruce, jade) +
              frond(-23, 56, jade, spruce),
            4,
          ),
        ) +
        shape('M-24 -41H23L17 -6Q0 4 -17 -6Z', terra) +
        shape('M6 -41H24L17 -6Q11 -2 2 -2Z', rust) +
        r(-26, -43, 52, 8, '#ee8252', 3) +
        ln('M-14 -31L-11 -15', '#ef9362', 3),
      k,
    )
  const lamp = (x, y, k) =>
    at(
      x,
      y,
      ln('M0 -60V0', wood, 2) +
        r(-7, -6, 14, 11, spruce, 4) +
        c(0, 11, 7, cream) +
        shape('M-22 12Q-14 -3 0 -3Q14 -3 22 12Z', leaf) +
        shape('M0 -3Q11 -3 22 12H6Q5 0 0 -3Z', spruce) +
        r(-23, 11, 46, 3, sun, 1.5),
      k,
    )
  const tiles = () =>
    r(-1, 0, 358, 223, sky) +
    repeat(8, (j) => ln('M' + (j * 46 + 18) + ' 0v160', '#c7dec7', 1.4)) +
    repeat(4, (j) => ln('M0 ' + (j * 42 + 9) + 'h354', '#c7dec7', 1.4)) +
    shape('M72 0H196L37 153H-70Z', '#f4f4dc') +
    shape('M210 0H228L74 153H54Z', '#f4f4dc') +
    r(0, 145, 354, 10, mint) +
    r(0, 155, 354, 68, '#f6d79f') +
    r(0, 155, 354, 6, '#fce8bb') +
    r(0, 211, 354, 12, '#d99552') +
    r(0, 211, 354, 3, '#f2b962')
  const jar = (x, y, h, f) =>
    at(
      x,
      y,
      r(-11, -h, 22, h, cream, 5) +
        r(-9, -h + 9, 18, h - 11, f, 3) +
        r(-10, -h - 2, 20, 6, wood, 1) +
        r(-6, -h + 6, 2, h - 12, '#ffffff99', 1),
    )
  const shelf = () =>
    jar(299, 62, 34, sun) +
    jar(326, 62, 26, terra) +
    jar(352, 62, 29, leaf) +
    r(279, 61, 89, 7, clay, 2) +
    r(283, 68, 82, 3, wood, 1) +
    shape('M290 71H307L290 85Z', wood)
  const tomato = (x, y, s) =>
    at(
      x,
      y,
      e(0, 0, 23, 5, '#cf9c67') +
        e(0, -14, 17, 16, terra) +
        e(-4, -16, 13, 13, '#ed6840') +
        ln('M-12 -16q0 -4 4 -5', '#ffa067', 2.7) +
        shape('M-1 -30l-10 -4 6 7-4 4 9 -3 6 5-1 -6 7 -4-10 1-2 -5Z', spruce),
      s,
    )
  const lemon = (x, y, s) =>
    at(
      x,
      y,
      e(0, 0, 19, 4, '#cf9c67') +
        c(0, -11, 12, saffron) +
        c(-2, -13, 11, sun) +
        ln('M-9 -14q1 -4 5 -5', yellow, 2.5) +
        shape('M-1 -23Q1 -33 15 -31Q8 -20 -1 -23', leaf),
      s,
    )
  const chili = at(
    68,
    192,
    shape('M0 0Q-20 12 -41 -4Q-26 17 -2 10Q9 7 0 0', terra) +
      ln('M-1 3Q4 -1 13 -2', spruce, 4) +
      ln('M-18 6L-7 5', '#f89a5a', 1.6),
    1,
    7,
  )
  function cooking() {
    const stove =
      e(179, 190, 108, 8, '#d29d63') +
      r(85, 175, 189, 15, pine, 5) +
      shape('M85 179L99 157H260L274 179Z', spruce) +
      r(99, 182, 20, 3, jade, 1) +
      c(249, 183, 2.2, sun) +
      c(259, 183, 2.2, cream)
    const handles = ln(
      'M130 122L88 104Q77 102 80 112L115 134M227 122L268 104Q281 102 276 112L243 134',
      pine,
      9,
    )
    const pot =
      shape('M106 106L113 152C117 182 240 182 246 152L252 106Z', spruce) +
      shape('M118 109L125 151Q132 172 214 169Q231 166 237 149L243 112Z', leaf) +
      e(179, 106, 76, 15, pine) +
      e(179, 108, 70, 10, saffron) +
      e(178, 108, 63, 8, sun) +
      ln('M127 129l4 17q2 7 15 9', '#79b975', 4) +
      ln('M212 162q14 -2 20 -9', spruce, 2) +
      emblem(181, 145, 0.172)
    const herbs = repeat(9, (j) =>
      at(
        121 + 14 * j,
        105 + Math.sin(j * 3.8) * 4,
        j % 2 ? shape('M-5 0Q1 -7 8 0Q0 5 -5 0Z', spruce) : r(-4, -3, 8, 6, terra, 2),
        0.9,
        j * 71,
      ),
    )
    const steam = repeat(3, (j) =>
      at(
        149 + 24 * j,
        94 - (j % 2) * 8,
        anim('Steam', ln('M0 0C18 -17 -16 -19 -1 -38', cream, 5), 2.4, -0.8 * j),
        1.1,
      ),
    )
    const bubbles = repeat(7, (j) =>
      at(
        124 + j * 17,
        106,
        anim('Boil', c(0, 0, 2 + (j % 3), saffron) + c(-1, -1, 1, yellow), 1.35, -0.34 * j),
      ),
    )
    const ladle = at(
      196,
      108,
      anim(
        'Stir',
        ln('M0 0L42 -72', wood, 10) +
          ln('M12 -24L42 -73', '#d9924a', 5) +
          c(42, -72, 2.1, wood) +
          e(-1, 0, 12, 4, wood),
        2,
      ),
    )
    return (
      tiles() +
      lamp(51, 29, 1) +
      shelf() +
      plant(28, 174, 0.59) +
      tomato(56, 184, 0.97) +
      lemon(36, 193, 0.77) +
      chili +
      stove +
      handles +
      pot +
      herbs +
      bubbles +
      ladle +
      ln('M105 108C118 126 235 126 253 108', '#8bc685', 3.5) +
      steam +
      tomato(300, 185, 1.22) +
      tomato(321, 194, 0.92) +
      lemon(283, 197, 0.86) +
      sparkle(106, 72, 0.86, 0.2) +
      sparkle(270, 86, 0.64, -0.7)
    )
  }
  function packTray() {
    const tray =
      shape('M-32 0H26L22 21Q21 25 17 25H-24Q-28 24 -28 21Z', cream) +
      shape('M11 1H26L22 21Q21 25 17 25H8Z', '#cae0c1') +
      repeat(6, (j) => r(-24 + j * 7, 7, 2, 13, '#c1d6b3', 1)) +
      r(-34, -2, 62, 6, spruce, 2) +
      r(-33, -3, 60, 2, leaf, 1) +
      r(-12, -3, 12, 28, sun, 1)
    return at(0, -106, anim('Pack', tray, 4))
  }
  function packing() {
    const stack = (x, y) =>
      at(
        x,
        y,
        e(0, 0, 38, 5, '#cc9d66') +
          repeat(2, (j) =>
            at(
              0,
              -21 - j * 20,
              shape('M-26 0H26L22 19H-22Z', cream) +
                r(-26, -1, 52, 4, spruce, 2) +
                r(10, -1, 6, 20, sun) +
                ln('M-16 7h13', mint, 3),
            ),
          ),
      )
    return (
      tiles() +
      shelf() +
      lamp(48, 24, 1) +
      plant(20, 168, 0.52) +
      stack(66, 181) +
      tomato(38, 192, 0.82) +
      lemon(79, 198, 0.71) +
      e(180, 187, 83, 9, '#cc9d66') +
      bag(183, 185, 1.41, true) +
      e(292, 188, 39, 5, '#cc9d66') +
      at(
        296,
        179,
        r(-26, -14, 54, 21, cream, 5) +
          e(1, -13, 27, 8, '#d4e4cf') +
          e(1, -13, 23, 6, leaf) +
          r(-25, -14, 52, 10, green, 3) +
          e(1, -14, 26, 7, spruce) +
          e(1, -15, 18, 5, jade) +
          emblem(-22, -11, 0.14),
        1,
        -8,
      ) +
      sparkle(110, 58, 0.9, -1) +
      sparkle(250, 97, 1) +
      sparkle(264, 83, 0.55, -0.4)
    )
  }
  const lobby = () =>
    r(-170, -3, 720, 227, pale) +
    r(-170, 117, 720, 69, '#bbd1ab') +
    r(-170, 114, 720, 5, '#7caa84') +
    r(-170, 170, 720, 8, '#91ac83') +
    r(-170, 178, 720, 50, '#f3d399') +
    r(-170, 178, 720, 4, '#ffe7b0') +
    repeat(13, (j) => ln('M' + (j * 66 - 202) + ' 226l42 -44', '#e5bd80', 1.6)) +
    ln('M-100 205H560', '#e5bd80', 1.5)
  const arch = (x, y, k) =>
    at(
      x,
      y,
      shape('M-51 0V-86A51 51 0 0 1 51 -86V0Z', '#f6d197') +
        shape('M-44 0V-85A44 44 0 0 1 44 -85V0Z', '#abd6c9') +
        c(14, -86, 18, '#fff2bc') +
        r(-44, -53, 24, 53, mint) +
        r(-16, -70, 33, 70, '#ebf0ce') +
        r(20, -49, 24, 49, cream) +
        repeat(4, (j) => r(-12, -65 + j * 16, 8, 10, mint) + r(3, -65 + j * 16, 8, 10, mint)) +
        ln('M0 1V-129M-44 -76H44', cream, 4) +
        r(-56, 0, 112, 7, wood, 3),
      k,
    )
  const lift = () =>
    r(34, 23, 106, 156, '#a96941', 3) +
    r(39, 28, 96, 149, wood) +
    r(43, 32, 88, 145, '#9eb396') +
    shape('M43 99L109 32H131V53L43 141Z', '#b6caab') +
    shape('M43 152L131 64V74L43 162Z', '#b6caab') +
    ln('M87 33V177', '#547864', 2) +
    r(33, 175, 109, 5, wood, 1) +
    r(69, 7, 36, 13, pine, 4) +
    ln('M76 15l3 -3 3 3', sun, 1.5) +
    ln('M92 12l3 3 3 -3', mint, 1.5) +
    r(21, 86, 8, 18, spruce, 2) +
    c(25, 91, 1.6, cream) +
    c(25, 98, 1.6, sun)
  const wallArt = (x, y) =>
    at(
      x,
      y,
      r(-20, -25, 42, 54, '#e8cba1', 1) +
        r(-22, -27, 42, 54, wood, 1) +
        r(-19, -24, 36, 48, cream) +
        c(1, -8, 11, sun) +
        shape('M-16 5Q-3 -1 14 9V20H-16Z', olive) +
        shape('M-16 20Q-1 2 14 4V20Z', leaf),
    )
  function courier() {
    const skin = '#bf653c',
      skinLight = '#dc8252',
      hair = '#282b23',
      pants = '#183830'
    const leg = (color, delay) => {
      const shoe =
        shape('M-6 -2L6 -4Q12 2 18 3Q23 4 22 10H-7Z', cream) +
        ln('M-7 9H21', pine, 2.4) +
        ln('M4 3L9 4', leaf, 2.4)
      const shin =
        shape('M-10 -3L10 -2L7 29L-7 29Z', color) +
        r(-7, 27, 13, 8, skin, 1) +
        r(-8, 24, 16, 5, '#416356', 1) +
        at(-1, 34, anim('Foot', shoe, 1.2, delay, 'linear'))
      return anim(
        'Hip',
        shape('M-12 -1Q-11 -11 9 -7L10 31Q11 42 0 42Q-10 42 -10 33Z', color) +
          at(0, 33, anim('Knee', shin, 1.2, delay, 'linear')),
        1.2,
        delay,
        'linear',
      )
    }
    const face =
      shape('M-10 -54L-9 -73L8 -70L7 -53Z', skin) +
      shape(
        'M-10 -68Q-17 -94 8 -92Q23 -91 21 -75L24 -70L21 -68Q21 -56 12 -56Q3 -56 -5 -66Z',
        skinLight,
      ) +
      shape('M-13 -65Q-29 -94 0 -98Q15 -101 20 -86Q14 -81 5 -82Q5 -72 -3 -70L-4 -63Z', hair) +
      c(-3, -72, 5.5, skinLight) +
      ln('M-4 -73l2 2', skin, 1.9) +
      shape('M4 -69Q10 -63 21 -66Q23 -54 12 -54Q4 -55 4 -69Z', hair) +
      ln('M14 -64q3 2 6 0', cream, 1.2) +
      ln('M12 -80q2 -1 4 0', hair, 1.6) +
      e(15, -75, 1.5, 2.1, hair)
    const cap =
      shape('M-19 -81Q-21 -99 -5 -102Q12 -106 18 -88Z', leaf) +
      shape('M-8 -102Q12 -106 18 -88L3 -86Q3 -100 -8 -102', spruce) +
      ln('M-18 -81L20 -88Q29 -89 32 -86', spruce, 4) +
      ln('M14 -86L30 -86', sun, 3) +
      c(9, -94, 3, sun) +
      c(-5, -102, 2, spruce)
    const rearArm = at(
      3,
      -46,
      anim(
        'Arm',
        ln('M-2 0L-10 30L-18 54', skin, 11) +
          c(-18, 54, 6, skin) +
          shape('M7 -2Q3 -12 -10 -5L-20 20L0 26Z', spruce),
        1.2,
      ),
    )
    const shirt =
      shape('M-10 -57Q-29 -50 -24 -17L-25 2Q-9 7 17 3L19 -38Q16 -50 5 -55Z', leaf) +
      shape('M-10 -57L9 -49L13 -55L-9 -62Z', spruce) +
      shape('M-24 -35L-18 -36Q-8 -11 7 -4L-24 -5Z', spruce) +
      ln('M-24 -1Q-4 3 16 0', sun, 3) +
      ln('M12 -48V-39', spruce, 2)
    const load = at(35, -12, anim('Bag', bag(7, 65, 0.77), 1.2))
    const arm =
      ln('M-11 -39L-6 -12Q-6 -6 0 -7L33 -11', skinLight, 13) +
      shape('M-22 -38Q-23 -54 -8 -51Q2 -50 2 -39L3 -23L-18 -19Z', spruce) +
      ln('M-18 -20L2 -24', sun, 3) +
      emblem(-10, -37, 0.068) +
      c(35, -11, 7.7, skinLight) +
      ln('M30 -16l6 -3', skinLight, 5) +
      ln('M34 -8l7 -1', skin, 1.4)
    const entire =
      rearArm +
      at(1, 0, leg('#0f3028', -0.6)) +
      at(-9, 0, leg('#234337', 0)) +
      face +
      cap +
      shirt +
      load +
      arm
    return e(179, 201, 69, 6, '#cf9d65') + at(165, 124, anim('Bob', entire, 0.6))
  }
  function delivery() {
    const back =
      arch(308, 135, 0.9) + lamp(233, 15, 0.84) + lift() + plant(59, 187, 0.66) + plant(337, 195, 0.85)
    return (
      lobby() +
      anim('Walkby', back, 4) +
      anim('Walk', courier(), 4) +
      sparkle(259, 112, 0.82, -0.5) +
      sparkle(274, 126, 0.48, -1.25)
    )
  }
  function doorstep() {
    const door =
      r(134, -7, 143, 184, wood, 3) +
      r(141, -4, 129, 182, cedar) +
      r(145, 0, 121, 176, spruce) +
      r(153, -6, 105, 114, 'none', 5, leaf, 3) +
      r(155, 117, 101, 52, 'none', 4, leaf, 3) +
      ln('M205 0V105M205 117V166', leaf, 2) +
      r(126, 172, 159, 8, '#a66845', 2) +
      r(124, 177, 163, 5, '#80482e', 1) +
      r(245, 78, 10, 26, wood, 5) +
      ln('M249 87h-16', sun, 5) +
      c(249, 98, 1.8, sun)
    const bell = at(
      204,
      59,
      c(0, -15, 16, pine) +
        c(0, -15, 13, '#0b4532', saffron, 2) +
        anim(
          'Ring',
          c(0, -14, 5, sun) +
            shape('M-15 9Q-9 5 -9 -2C-9 -17 9 -17 9 -2Q9 5 15 9Z', sun) +
            c(0, 9, 4, saffron) +
            ln('M-15 9H15', saffron, 3),
          2,
        ) +
        anim(
          'Chime',
          ln(
            'M-20 -10Q-25 -5 -22 2M-25 -16Q-34 -10 -31 2M20 -10Q25 -5 22 2M25 -16Q34 -10 31 2',
            yellow,
            2.3,
          ),
          2,
        ),
    )
    const garland = repeat(21, (j) =>
      at(
        133 + j * 7.25,
        6 + Math.abs(Math.sin((j * Math.PI) / 10)) * 15,
        shape('M0 0Q-6 10 0 18Q7 9 0 0Z', j % 2 ? jade : olive) +
          c(0, 0, 4.8, j % 3 ? sun : terra) +
          c(1, -2, 2, '#ffd467'),
      ),
    )
    const mat =
      shape('M111 185H266L297 212H89Z', terra) +
      ln('M114 189h149l18 18H102Z', '#f4bc7c', 2) +
      repeat(16, (j) => ln('M' + (99 + 12 * j) + ' 213v3', rust, 1.7))
    const kolam = at(
      226,
      198,
      repeat(8, (j) => g(ln('M0 0Q-14 -10 0 -18Q14 -10 0 0', cream, 1.7), 'rotate(' + j * 45 + ')')),
      '1 .49',
    )
    return (
      lobby() +
      door +
      garland +
      bell +
      mat +
      kolam +
      wallArt(59, 58) +
      plant(60, 191, 0.81) +
      plant(314, 189, 0.61) +
      e(148, 198, 56, 6, '#973f29') +
      at(148, 196, anim('Land', bag(0, 0, 1.2), 4)) +
      sparkle(98, 120, 0.9, -1) +
      sparkle(190, 93, 0.74, -1.2)
    )
  }
  return [cooking, packing, delivery, doorstep][i]()
}
const artCSS = `
@keyframes tzSteam{0%{transform:translate(-4px,12px) scale(.7);opacity:0}35%{opacity:1}76%{opacity:.84}100%{transform:translate(5px,-29px) scale(1.08);opacity:0}}
@keyframes tzStir{0%,100%{transform:translate(-31px,0) rotate(-13deg)}50%{transform:translate(15px,1px) rotate(7deg)}}
@keyframes tzBoil{0%,100%{transform:scale(.5);opacity:0}22%{opacity:1}65%{transform:translateY(-10px) scale(1.15);opacity:1}86%{transform:translateY(-14px) scale(.85);opacity:0}}
@keyframes tzPack{0%,100%{transform:translateY(-13px);opacity:0}12%{transform:translateY(-8px);opacity:1}30%{transform:translateY(-5px);opacity:1}55%{transform:translateY(25px);opacity:1}66%,82%{transform:translateY(50px);opacity:1}87%{transform:translateY(55px);opacity:0}}
@keyframes tzSpark{0%,100%{transform:scale(.48);opacity:.6}47%{transform:scale(1.14);opacity:1}}
@keyframes tzSway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes tzWalkby{0%,100%{transform:translateX(5px)}50%{transform:translateX(-6px)}}
@keyframes tzWalk{0%,100%{transform:translateX(-5px)}50%{transform:translateX(5px)}}
@keyframes tzHip{0%,100%{transform:rotate(-27deg)}12.5%{transform:rotate(-18deg)}25%{transform:rotate(-4deg)}37.5%{transform:rotate(12deg)}50%{transform:rotate(22deg)}62.5%{transform:rotate(5deg)}75%{transform:rotate(-21deg)}87.5%{transform:rotate(-32deg)}}
@keyframes tzKnee{0%,100%{transform:rotate(4deg)}12.5%{transform:rotate(14deg)}25%{transform:rotate(9deg)}37.5%{transform:rotate(4deg)}50%{transform:rotate(7deg)}62.5%{transform:rotate(47deg)}75%{transform:rotate(55deg)}87.5%{transform:rotate(26deg)}}
@keyframes tzFoot{0%,100%{transform:rotate(17deg)}12.5%{transform:rotate(4deg)}25%{transform:rotate(-5deg)}37.5%{transform:rotate(-16deg)}50%{transform:rotate(-17deg)}62.5%{transform:rotate(-17deg)}75%{transform:rotate(-14deg)}87.5%{transform:rotate(1deg)}}
@keyframes tzBob{0%,100%{transform:translateY(7px)}50%{transform:translateY(0)}}
@keyframes tzArm{0%,100%{transform:rotate(18deg)}50%{transform:rotate(-38deg)}}
@keyframes tzBag{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
@keyframes tzRing{0%,38%,100%{transform:rotate(0)}8%,23%{transform:rotate(-16deg)}16%,30%{transform:rotate(15deg)}}
@keyframes tzChime{0%,45%,100%{opacity:0}15%,32%{opacity:1}}
@keyframes tzLand{0%,100%{transform:translateY(-1px)}8%{transform:scale(1.018,.982)}18%,92%{transform:scale(1)}}
.tracking-frame .move{transform-box:view-box;transform-origin:0 0}
@media (prefers-reduced-motion:reduce){.tracking-frame .move{animation:none!important}}
`
const sceneNames = ['Cooking', 'Packing', 'Delivery', 'Doorstep']
function trackingArt(index) {
  return (
    '<g class="tracking-frame" role="img" aria-label="' +
    [
      'A steaming pot on the kitchen stove',
      'A sealed container going into a Tezar Eats bag',
      'A Tezar courier walking past the lift with your meal',
      'Your meal at the apartment door',
    ][index] +
    '">' +
    deliveryArt(index) +
    '</g>'
  )
}
