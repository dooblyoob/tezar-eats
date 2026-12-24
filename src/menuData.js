// Preview settings. Only use contacts and nutrition approved by the kitchen.
export const kitchen = {
  name: 'TEZAR EATS',
  company: 'Sri Vijay E Vehicles Pvt. Ltd.',
  community: 'Prestige Jindal City',
  timeZone: 'Asia/Kolkata',
  price: 70,
  demoDeliveryFee: 10, // Once per delivery in the local preview only.
  mark: './mark.svg',
  wordmark: './wordmark.svg',
  whatsapp: '', // International number, digits only. Empty keeps checkout local.
  fssai: '',
  hours: [
    { label: 'Lunch', time: '12:30–2:00 PM' },
    { label: 'Dinner', time: '7:30–9:00 PM' },
  ],
  reviews: [], // Each approved entry has quote, name and role fields.
  nutrition: {}, // Key by "day.spot", e.g. "Monday.main", with portion, kcal and protein.
  mealDetails: {}, // Key by weekday, with kcal, protein, carbs, fat and allergens for the standard thali.
}
export const money = value => '₹' + value.toLocaleString('en-IN')
export const preferences = ['Rice + 2 Chapatis', 'Full Rice']
export const nav = [
  ['home', 'Home'], ['story', 'Our story'], ['price', 'How it’s ' + money(kitchen.price)],
  ['delivery', 'Delivery'], ['faq', 'FAQs'],
]
export const menuNav = [
  ['home', 'Home'], ['menu', 'Explore meals'], ['weekly', 'Weekly menu'], ['bulk', 'Bulk orders'], ['reviews', 'Reviews'],
]

const pack = {
  liquid: ['Sealed for the ride', 'We heat-seal each gravy in its own food-grade cup and stand it upright in the delivery bag. Your gravy stays separate from the rest of the meal.'],
  rasam: ['A separate cup for rasam', 'Thin rasam gets its own spill-proof, heat-sealed cup. We pack it upright so it never soaks the rice or chapatis on the way.'],
  veg: ['From the morning market', 'We buy vegetables each morning for that day’s orders. Rotating the vegetables lets us use each fresh batch and reduce kitchen waste.'],
  rice: ['Hot from the steamer', 'We steam rice in small batches for each route and pack it minutes before dispatch. The gravy travels separately so the grains stay fluffy.'],
  bread: ['Straight off the tawa', 'We wrap the chapatis together while they’re warm, just before dispatch. The gravy goes into a separate heat-sealed cup.'],
  crisp: ['A dry pouch for the crunch', 'We seal this side in its own dry pouch, away from the steam from the rice and gravies.'],
  pickle: ['Add a little at a time', 'The pickle comes separately so you can mix as much as you like into your rice.'],
  cold: ['Cool, crisp and separate', 'We seal chilled sides separately from the hot food. Crispy sides travel in a dry, moisture-lock pouch that stays closed until you eat.'],
  extra: ['A sweet finish at no extra cost', 'The kitchen portions the sweet into a separate lidded cup. It’s part of the daily meal price, with no extra charge.'],
  meal: ['One price for everyone', 'Each thali is ' + money(kitchen.price) + ', including packing. The preview adds one ' + money(kitchen.demoDeliveryFee) + ' example delivery fee for the whole order.'],
}
const dish = (name, art, note, ingredients, service, short = name) =>
  ({ name, short, art, note, ingredients, service: pack[service] })
const sambar = (name, art, note, ingredients) =>
  dish(name, art, note, ingredients, 'liquid')
const rasam = (name, art, note, ingredients) => dish(name, art, note, ingredients, 'rasam')
const veg = (name, art, note, ingredients) =>
  dish(name, art, note, ingredients, 'veg')
const gravy = (name, art, note, ingredients) => dish(name, art, note, ingredients, 'liquid')
const chapatis = dish('Soft Tawa Chapatis', 'chapati',
  'Two whole-wheat chapatis, rolled by hand and cooked on the tawa until lightly blistered.',
  'Whole wheat flour, water', 'bread', 'Chapatis')
const rice = dish('Steamed Sona Masoori Rice', 'rice',
  'We rinse the grains and steam them in small batches for a soft, fluffy mound that soaks up every spoonful of sambar.',
  'Sona Masoori rice, filtered water', 'rice', 'Steamed Rice')
const tomato = rasam('Tomato Rasam', 'tomato',
  'Ripe tomatoes simmer with tamarind and hand-pounded spices. A quick curry leaf tempering finishes this light, tangy broth.',
  'Tomato, tamarind, pepper, coriander, cumin')
const curd = dish('Thick Curd', 'curd',
  'Cool, plain curd with a gentle tang. Try a spoonful with the last of your steamed rice.',
  'Milk, live curd culture', 'cold', 'Curd')
const appalam = dish('Crisp Appalam', 'appalam',
  'A thin urad dal wafer with little blisters that crackle when you break it into your rice.',
  'Urad dal, salt, oil', 'crisp', 'Appalam')
const pickle = (name, note, ingredients) => dish(name + ' Pickle', 'pickle', note, ingredients, 'pickle')
const mango = pickle('Mango', 'Tart pieces of raw mango with mustard and chilli. Mix a little into the curd rice.',
  'Raw mango, mustard, chilli')
const sweet = (name, art, note, ingredients) =>
  dish(name, art, note, ingredients, 'extra')

const week = [
  {
    day: 'Monday',
    main: sambar('Drumstick Sambar', 'drumstick',
      'Slow-cooked toor dal and tender drumsticks, finished with freshly ground sambar podi and a fragrant curry leaf tadka.',
      'Toor dal, drumstick, tamarind, mustard seeds, curry leaves'),
    broth: tomato,
    veg: veg('Beans & Carrot Poriyal', 'beans',
      'Finely chopped vegetables are tossed in a little cold-pressed oil, then finished with freshly grated coconut.',
      'Green beans, carrot, coconut, mustard seeds'),
    rice, gravy: gravy('Veg Kurma', 'kurma', 'The kurma gets its creamy texture from a fresh coconut paste.',
      'carrot, green peas, coconut, fennel'),
    curd, crisp: appalam, pickle: mango,
  },
  {
    day: 'Tuesday',
    main: sambar('Keerai Pappu', 'spinach', 'Spinach cooks down into soft lentils. We mash the two together before adding a garlic and chilli tempering.',
      'Spinach, toor dal, garlic, dry chilli, cumin'),
    broth: rasam('Pepper-Jeera Rasam', 'pepper', 'We crack peppercorns and cumin by hand just before they go into the tamarind broth.',
      'Black pepper, cumin, tamarind, curry leaves'),
    veg: veg('Cabbage-Coconut Palya', 'cabbage', 'We quickly sauté ribbons of cabbage to keep their bite, then fold in fresh coconut.',
      'Cabbage, coconut, split urad dal, curry leaves'),
    rice, gravy: gravy('Aloo Masala', 'aloo', 'Soft potatoes and sweet onions simmer with ginger and turmeric.',
      'potato, onion, ginger, turmeric'),
    curd: dish('Spiced Buttermilk', 'majjige', 'We whisk curd until light with roasted cumin and a handful of chopped coriander.',
      'Curd, cumin, coriander', 'cold', 'Majjige'),
    crisp: appalam, pickle: pickle('Garlic', 'Garlic cloves in a tangy chilli and mustard pickle. A little goes a long way.',
      'Garlic, chilli, mustard'),
  },
  {
    day: 'Wednesday',
    main: dish('Bisibele Bath', 'bisi', 'Rice, dal and vegetables cook together with a freshly roasted spice blend. A handful of cashews adds crunch.',
      'Rice, toor dal, carrot, peas, tamarind, cashew', 'rice'),
    broth: dish('Boondi Raita', 'raita', 'Tiny gram-flour pearls soften in whisked curd with a pinch of roasted cumin.',
      'Curd, gram flour, cumin, coriander', 'cold'),
    veg: veg('Vendakkai Fry', 'okra', 'We slice okra into thin rounds and slowly pan-roast it with a dusting of chilli until the edges turn crisp.',
      'Okra, chilli, curry leaves, mustard seeds'),
    rice: { ...rice, note: 'A smaller scoop of plain, fluffy rice balances the rich spices of the Bisibele Bath.' },
    gravy: gravy('Dal Tadka', 'dal', 'Yellow dal gets a final sizzling spoonful of garlic, cumin and chilli.',
      'toor dal, garlic, cumin, chilli'),
    crisp: appalam, pickle: pickle('Lemon', 'Soft pieces of lemon in a tangy pickle with chilli and fenugreek.',
      'Lemon, chilli, fenugreek'),
  },
  {
    day: 'Thursday',
    main: sambar('Mor Kuzhambu', 'mor', 'A mild buttermilk curry thickened with ground coconut and cumin, gently heated to keep it silky.',
      'Curd, ash gourd, coconut, cumin, turmeric'),
    broth: rasam('Garlic Rasam', 'garlic', 'Lightly crushed garlic and pepper infuse a thin tomato and tamarind broth.',
      'Garlic, pepper, tomato, tamarind, curry leaves'),
    veg: veg('Beetroot-Coconut Poriyal', 'beet', 'Small cubes of beetroot steam in their own juices before we add a generous pinch of coconut.',
      'Beetroot, coconut, mustard seeds, green chilli'),
    rice, gravy: gravy('Chana Masala', 'chana', 'Overnight-soaked chickpeas simmer in a spiced onion and tomato gravy.',
      'chickpeas, onion, tomato, ginger'),
    curd, crisp: dish('Crisp Fryums', 'fryums', 'These light, crunchy rice wheels pair well with the cool curd and the warm kuzhambu.',
      'Rice, salt, oil', 'crisp', 'Fryums'),
  },
  {
    day: 'Friday', special: 'Special',
    main: sambar('Tiffin Sambar', 'tiffin', 'A mellow, slightly sweet sambar with soft pumpkin, shallots and a fresh batch of roasted sambar podi.',
      'Toor dal, pumpkin, shallots, tamarind, curry leaves'),
    broth: tomato,
    veg: veg('Vazhakkai Roast', 'banana', 'Slices of raw banana roast on a wide tawa until golden, with curry leaves and a light coating of masala.',
      'Raw banana, chilli, turmeric, curry leaves'),
    rice, scoop: dish('Lemon Rice', 'lemon', 'A small scoop of turmeric rice with peanuts, mustard seeds and fresh lemon juice.',
      'Rice, lemon, peanuts, mustard, turmeric, curry leaves', 'rice'),
    gravy: gravy('Peas Kurma', 'peas', 'Tender green peas simmer in a light coconut and fennel gravy.', 'peas, coconut, fennel, onion'),
    curd, crisp: appalam,
    sweet: sweet('Mini Rava Kesari', 'kesari', 'We toast rava in ghee, stir until silky and finish each little portion with roasted cashews.',
      'Semolina, ghee, sugar, cashews, cardamom'),
  },
  {
    day: 'Saturday',
    main: sambar('Mixed Veg Sambar', 'mixed', 'A changing mix of market vegetables simmers in toor dal and tamarind with our house sambar podi.',
      'Toor dal, carrot, pumpkin, tomato, curry leaves'),
    broth: rasam('Jeera Rasam', 'jeera', 'Freshly toasted cumin and crushed coriander give this light broth a warm, earthy finish.',
      'Cumin, coriander, tomato, tamarind'),
    veg: veg('Kovakkai Fry', 'ivy', 'We slice ivy gourds lengthwise, then roast them in small batches with chilli and coconut.',
      'Ivy gourd, dry chilli, coconut, mustard seeds'),
    rice, gravy: gravy('Homestyle Rajma', 'rajma', 'Kidney beans cook slowly in a rich tomato gravy until creamy.',
      'kidney beans, tomato, ginger, onion'),
    curd, pickle: mango,
  },
  {
    day: 'Sunday', special: 'Feast',
    main: sambar('Mysore Sambar', 'mysore', 'Roasted spices, lentils and coconut are ground together for a deep, fragrant Sunday sambar.',
      'Toor dal, shallots, coconut, tamarind, coriander seeds'),
    broth: rasam('Pepper Rasam', 'pepper', 'We hand-pound black pepper with garlic, then simmer it briefly in a bright tamarind broth.',
      'Black pepper, garlic, tamarind, coriander'),
    veg: veg('Potato Podimas', 'potato', 'Steamed potatoes are crumbled by hand, tossed with a mustard seed tempering and finished with lemon.',
      'Potato, turmeric, coconut, mustard seeds, lemon'),
    rice, scoop: dish('Puliyogare', 'puli', 'A scoop of tangy tamarind rice with roasted peanuts, sesame seeds and curry leaves.',
      'Rice, tamarind, peanuts, sesame, curry leaves', 'rice'),
    gravy: gravy('Rich Veg Gravy', 'rich', 'Mixed vegetables simmer in a thick tomato and cashew sauce.',
      'carrot, beans, peas, tomato, cashews'),
    curd, crisp: appalam,
    sweet: sweet('Mini Semiya Payasam', 'payasam', 'Roasted vermicelli simmers in milk with cardamom. A few toasted cashews and raisins finish the cup.',
      'Milk, wheat vermicelli, cardamom, cashews, raisins'),
  },
]
// The plate and thumbnail list share one ID per dish. The price seal is separate.
export const spots = ['main', 'broth', 'veg', 'rice', 'chapatis', 'gravy', 'curd', 'crisp', 'pickle', 'scoop', 'bonus']
export const menu = week.map(day => {
  const entry = { ...day, chapatis, bonus: day.sweet || dish(money(kitchen.price) + ' Complete Meals', 'meal',
    'Our ' + day.day + ' thali pairs ' + day.main.name + ' and ' + day.broth.name + ' with rice, a vegetable dish, chapatis, gravy and sides.',
    rice.short + ', wheat, vegetables, dal, dairy', 'meal', 'Complete Meals') }
  entry.spots = spots.filter(id => entry[id])
  entry.dishes = entry.spots.filter(id => entry[id].art !== 'meal')
  for (const id of entry.spots) {
    entry[id] = { ...entry[id], nutrition: kitchen.nutrition[day.day + '.' + id] }
  }
  return entry
})

// Anchor weekdays to the kitchen, including for visitors in other time zones.
export function kitchenDate(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: kitchen.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now)
}

export function menuIndex(date = kitchenDate()) {
  return (new Date(date + 'T00:00:00Z').getUTCDay() + 6) % 7
}

export function nextDate(index, today = kitchenDate()) {
  const date = new Date(today + 'T00:00:00Z')
  date.setUTCDate(date.getUTCDate() + (index - menuIndex(today) + 7) % 7)
  return date.toISOString().slice(0, 10)
}

export function thaliItems(day, fullRice = false) {
  // Keep the existing five-line summary for the weekly list and order review.
  const riceName = day.scoop ? 'Rice + ' + day.scoop.name : day.rice.short
  return [
    { id: 'rice', name: riceName + (fullRice ? ' (extra)' : ''), art: 'rice' },
    ...['main', 'broth', 'veg'].map(id => ({ id, name: day[id].name, art: day[id].art })),
    { id: 'bread', name: (fullRice ? '' : '2 Chapatis + ') + day.gravy.name, art: fullRice ? day.gravy.art : 'chapati' },
  ]
}

export function extras(day) {
  const sides = [day.curd?.short, day.crisp?.short, day.pickle?.name].filter(Boolean)
  const name = sides.length === 3 ? sides[0] + ', ' + sides[1] + ' & ' + sides[2] :
    sides.join(day.curd ? ', ' : ' & ')
  return [name, day.sweet?.name].filter(Boolean).join(' · ')
}

export function quote(quantity, preview = true) {
  const count = Number(quantity)
  const food = kitchen.price * count
  const delivery = preview ? kitchen.demoDeliveryFee : 0
  const total = food + delivery
  if (count <= 0 || !Number.isInteger(count) || !Number.isSafeInteger(total)) return null
  return { count, food, delivery, total }
}

// A self-declared destination for the preview, pending the kitchen's tower list.
export function destination({ location, tower, flat }, bulk) {
  if (bulk && location === 'clubhouse') return 'Clubhouse, ' + kitchen.community
  if (location !== 'flat' || !tower || !flat || !/^[1-9]\d*$/.test(tower.trim())) return ''
  if (!/^(?=.*[1-9])[a-z\d]+(?:[-/ ][a-z\d]+)*$/i.test(flat.trim())) return ''
  return 'Tower ' + tower.trim() + ', Flat ' + flat.trim() + ', ' + kitchen.community
}
