// A dish belongs to a single plate marker and has its own description.
// Each definition holds the title, the short label and two lines of copy.
const dishes = {
  drumstick: [
    'Drumstick sambar',
    'Sambar',
    'Tender drumsticks simmer with toor dal and',
    'tamarind, then get a curry leaf tempering.',
  ],
  tomato: [
    'Tomato rasam',
    'Rasam',
    'Ripe tomatoes, tamarind and black pepper',
    'make this a light, tangy broth.',
  ],
  beans: [
    'Beans and carrot poriyal',
    'Poriyal',
    'Chopped beans and carrots tossed with',
    'mustard seeds and freshly grated coconut.',
  ],
  kurma: [
    'Vegetable kurma',
    'Kurma',
    'Carrots and peas simmer in a creamy paste',
    'of freshly ground coconut and fennel.',
  ],
  spinach: [
    'Keerai pappu',
    'Pappu',
    'Spinach and toor dal cooked until soft, then',
    'tempered with garlic, cumin and dry chillies.',
  ],
  pepperJeera: [
    'Pepper-jeera rasam',
    'Rasam',
    'Hand-crushed pepper and toasted cumin',
    'simmer in a warm tamarind broth.',
  ],
  cabbage: [
    'Cabbage and coconut palya',
    'Palya',
    'Thin ribbons of cabbage tossed with urad dal,',
    'curry leaves and a handful of coconut.',
  ],
  aloo: [
    'Aloo masala',
    'Aloo',
    'Soft potatoes and sweet onions cooked with',
    'ginger, curry leaves and a little turmeric.',
  ],
  majjige: [
    'Spiced buttermilk',
    'Majjige',
    'Curd whisked until light with roasted cumin',
    'and freshly chopped coriander.',
  ],
  bisi: [
    'Bisibele bath',
    'Bisi bele',
    'Rice, lentils and vegetables cooked together',
    'with roasted spices and crunchy cashews.',
  ],
  raita: [
    'Boondi raita',
    'Raita',
    'Little gram-flour pearls folded into cool,',
    'whisked curd with a pinch of roasted cumin.',
  ],
  okra: [
    'Vendakkai fry',
    'Bhindi',
    'Thin rounds of okra pan-roasted with chilli',
    'and mustard seeds until the edges crisp up.',
  ],
  dal: [
    'Dal tadka',
    'Dal tadka',
    'Yellow lentils finished with a sizzling spoonful',
    'of garlic, cumin and dry chilli.',
  ],
  tiffin: [
    'Tiffin sambar',
    'Sambar',
    'Pumpkin and shallots give this mild sambar',
    'its sweetness. Roasted spices finish it off.',
  ],
  banana: [
    'Vazhakkai roast',
    'Roast',
    'Slices of raw banana roasted on a hot tawa',
    'with chilli, turmeric and curry leaves.',
  ],
  peas: [
    'Peas kurma',
    'Kurma',
    'Green peas simmered in coconut gravy with',
    'fennel and gently browned onion.',
  ],
  lemon: [
    'Lemon rice',
    'Lemon rice',
    'A small scoop of turmeric rice with peanuts,',
    'mustard seeds and fresh lemon juice.',
  ],
  kesari: [
    'Mini rava kesari',
    'Kesari',
    'Semolina toasted in ghee, cooked until soft',
    'and topped with cashews and cardamom.',
  ],
  mixed: [
    'Mixed vegetable sambar',
    'Sambar',
    'A mix of market vegetables cooked in toor',
    'dal with tamarind and house sambar podi.',
  ],
  jeera: [
    'Jeera rasam',
    'Rasam',
    'Toasted cumin and crushed coriander give',
    'this thin tomato broth a warm finish.',
  ],
  ivy: [
    'Kovakkai fry',
    'Kovakkai',
    'Ivy gourd cut lengthwise and roasted in small',
    'batches with chilli and coconut.',
  ],
  rajma: [
    'Homestyle rajma',
    'Rajma',
    'Kidney beans slow-cooked in a tomato and',
    'ginger gravy until the beans turn creamy.',
  ],
  mysore: [
    'Mysore sambar',
    'Sambar',
    'Roasted lentils, spices and fresh coconut',
    'give this Sunday sambar its rich flavour.',
  ],
  pepper: [
    'Pepper rasam',
    'Rasam',
    'Crushed black pepper and garlic simmered',
    'with tomatoes and a little tamarind.',
  ],
  potato: [
    'Potato podimas',
    'Podimas',
    'Steamed potatoes crumbled by hand and',
    'tossed with mustard seeds and lemon.',
  ],
  rich: [
    'Rich vegetable gravy',
    'Veg gravy',
    'Carrots, peas and beans in a thick tomato',
    'gravy with ground cashews.',
  ],
  puli: [
    'Puliyogare',
    'Puliyogare',
    'A scoop of tangy tamarind rice with roasted',
    'peanuts, sesame seeds and curry leaves.',
  ],
  payasam: [
    'Mini semiya payasam',
    'Payasam',
    'Vermicelli simmered in milk with cardamom,',
    'toasted cashews and raisins.',
  ],
  appalam: [
    'Crisp appalam',
    'Appalam',
    'A light, blistered urad dal wafer, packed',
    'separately so it stays crisp.',
  ],
  mango: [
    'Mango pickle',
    'Pickle',
    'A spoonful of tart raw mango pickle with',
    'mustard and chilli to mix into your rice.',
  ],
  garlicPickle: [
    'Garlic pickle',
    'Pickle',
    'Garlic cloves in a tangy chilli and mustard',
    'pickle. A little goes a long way.',
  ],
  lemonPickle: [
    'Lemon pickle',
    'Pickle',
    'A spoonful of soft, tangy lemon pickle with',
    'chilli and fenugreek.',
  ],
  mor: [
    'Mor kuzhambu',
    'Kuzhambu',
    'A mild buttermilk curry with ash gourd, coconut',
    'and cumin, finished with a mustard seed tadka.',
  ],
  garlic: [
    'Garlic rasam',
    'Rasam',
    'A light tomato and tamarind broth with crushed',
    'garlic, pepper and a curry leaf tempering.',
  ],
  beet: [
    'Beetroot poriyal',
    'Poriyal',
    'Diced beetroot steamed until tender and tossed',
    'with mustard seeds and freshly grated coconut.',
  ],
  rice: [
    'Steamed rice',
    'Rice',
    'Soft Sona Masoori rice, steamed in small batches',
    'to soak up the gravies and rasam.',
  ],
  bread: [
    'Soft tawa chapatis',
    'Chapatis',
    'Two whole-wheat chapatis, rolled by hand and',
    'cooked on the tawa until lightly blistered.',
  ],
  chana: [
    'Chana masala',
    'Chana masala',
    'Chickpeas simmered in an onion and tomato',
    'gravy with ginger, cumin and garam masala.',
  ],
  curd: [
    'Thick curd',
    'Curd',
    'Cool, plain curd with a gentle tang. Try a',
    'spoonful with the last of your steamed rice.',
  ],
  fryums: [
    'Crisp fryums',
    'Fryums',
    'Crunchy rice wheels packed separately to',
    'keep them crisp until you sit down to eat.',
  ],
}
const week = [
  ['Monday', 'drumstick tomato beans rice bread kurma curd appalam mango'],
  ['Tuesday', 'spinach pepperJeera cabbage rice bread aloo majjige appalam garlicPickle'],
  ['Wednesday', 'bisi raita okra rice bread dal appalam lemonPickle'],
  ['Thursday', 'mor garlic beet rice bread chana curd fryums'],
  ['Friday', 'tiffin tomato banana rice bread peas curd appalam lemon kesari'],
  ['Saturday', 'mixed jeera ivy rice bread rajma curd mango'],
  ['Sunday', 'mysore pepper potato rice bread rich curd appalam puli payasam'],
].map(([day, list], index) => {
  // Coordinates and thumbnail radii in the phone's 390 × 844 viewBox.
  const points = [
    [120, 214, 34],
    [195, 186, 30],
    [269, 214, 33],
    [191, 279, 41],
    [117, 326, 33],
    [189, 373, 29],
    [288, 287, 28],
    [251, 351, 30],
    [232, 318, 16],
  ]
  if (index < 2) points[7] = [258, 358, 25]
  if (index === 2) points.splice(6, 3, [280, 300, 33], [232, 319, 15])
  if (index === 5) points.splice(6, 3, [266, 317, 36], [232, 364, 16])
  if (index === 4 || index === 6) points.splice(7, 2, [283, 339, 20], [233, 306, 20], [253, 366, 21])
  const items = list.split(' ').map((id, n) => {
    const [title, label, first, last] = dishes[id]
    const [x, y, r] = points[n]
    const spin =
      n === 0 || id === 'rice' ? 0 : Math.round(-90 - (Math.atan2(y - 282, x - 195) * 180) / Math.PI)
    return [title, label, id, first, last, spin, x, y, r]
  })
  return { day, items, art: 'plate' + index }
})
const price = (n) => '₹' + Number(n).toLocaleString('en-IN')
const fee = 10
const unitPrice = 70
const total = () => qty * unitPrice + fee

// Use a calendar date in the kitchen's zone even on phones set to another zone.
const kitchenDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
function serviceDate(now = new Date()) {
  const [day, month, year] = kitchenDate.format(now).split('/').map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}
function weekday(date) {
  return (date.getUTCDay() + 6) % 7
}
const dateLabel = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', month: 'long', day: 'numeric' })
let serviceDay = serviceDate(),
  today = weekday(serviceDay)
let menuDay = today,
  data = week[today].items
function dateFor(day) {
  return dateLabel.format(new Date(serviceDay.getTime() + (day - today) * 86400000))
}
function selectDay(day) {
  if (!Number.isInteger(day) || !week[day]) return
  menuDay = day
  data = week[day].items
  spot = 0
  angle = 0
}
