const fs = require('fs')
process.chdir(__dirname)
const react = require('react'),
  { renderToStaticMarkup } = require('react-dom/server'),
  lucide = require('lucide-react')
const src = ['menuData.js', 'scenes.js', 'views.js', 'actions.js']
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n')
const names = ['Home', 'Menu', 'Review order', 'Tracking', 'Profile', 'Wallet']
const icons = {}
for (const n of 'ArrowLeft ArrowRight ArrowUpRight Plus Minus PencilLine CircleUserRound Zap Smartphone CreditCard CookingPot MapPin CalendarDays MessageCircleQuestion ReceiptText Leaf Phone Info Check Banknote Bike Wifi House Utensils ShoppingCart UserRound Wallet ChevronDown Sun Moon ChevronRight RotateCw'.split(
  ' ',
)) {
  icons[n] = renderToStaticMarkup(react.createElement(lucide[n]))
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '')
}
const file = (f) =>
  'data:' +
  {
    jpg: 'image/jpeg',
    webp: 'image/webp',
    svg: 'image/svg+xml',
    png: 'image/png',
    mp4: 'video/mp4',
    ttf: 'font/ttf',
  }[f.split('.').pop()] +
  ';base64,' +
  fs.readFileSync(f).toString('base64')
const path = {
  kitchen: '../public/food/kitchen.webp',
  mark: '../public/mark.svg',
  wordmark: '../public/wordmark.svg',
  ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['plate' + i, 'media/plate' + i + '.webp'])),
  ev: 'media/ev1.jpg',
  stove: 'media/cooktop.jpg',
  film: 'media/menu.mp4',
}
const assets = Object.fromEntries(Object.entries(path).map(([k, v]) => [k, file(v)]))
const fonts = ['400Regular', '500Medium', '600SemiBold', '700Bold']
  .map(
    (n) =>
      '@font-face{font-family:Poppins;font-weight:' +
      n.slice(0, 3) +
      ';src:url("' +
      file('media/' + n + '.ttf') +
      '") format("truetype")}',
  )
  .join('\n')
const html = fs
  .readFileSync('shell.html', 'utf8')
  .replace('FONTS', () => fonts)
  .replace('LINKS', names.map((n, i) => '<button data-page="' + i + '">' + n + '</button>').join(''))
  .replace(
    'PROGRAM',
    () => 'const assets=' + JSON.stringify(assets) + ',icons=' + JSON.stringify(icons) + ';\n' + src,
  )
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', html)
