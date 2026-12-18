// Enter confirmed local service details here. Empty fields show visible TODOs.
export const kitchen = {
  name: 'TEZAR EATS',
  price: 70,
  demoDeliveryFee: 10, // Illustrative amount per scheduled stop. Never sent to the kitchen.
  mark: './mark.svg',
  wordmark: './wordmark.svg',
  whatsapp: '', // International number, digits only. Empty keeps checkout local.
  fssai: '',
  hours: [
    { label: 'Lunch', time: '12:30–2:00 PM' },
    { label: 'Dinner', time: '7:30–9:00 PM' },
  ],
  zones: [], // Each entry is [area name, six-digit PIN string].
  reviews: [], // Each approved entry has quote, name and role fields.
  nutrition: {}, // Key by "day.spot", e.g. "Monday.main", with portion, kcal and protein fields.
}
export const money = value => '₹' + value.toLocaleString('en-IN')
export const plans = [
  { name: 'Single trial meal', meals: 1, perks: ['One complete thali', 'Choose lunch or dinner', 'No subscription needed'] },
  { name: 'Weekly tiffin pass', meals: 6, perks: ['Six meals per pass', 'Skip a day or pause your pass', 'Lunch or dinner'] },
  { name: 'Monthly tiffin plan', meals: 26, perks: ['Priority delivery slot', 'Friday & Sunday sweets included', 'Flexible skips and pauses'] },
]
export const preferences = ['Rice + 2 Chapatis', 'Full Rice']
export const nav = [
  ['home', 'Home'], ['story', 'Our story'], ['price', 'How it’s ' + money(kitchen.price)],
  ['delivery', 'Delivery'], ['faq', 'FAQs'],
]
export const menuNav = [
  ['home', 'Home'], ['menu', 'Explore meals'], ['weekly', 'Weekly menu'], ['plans', 'Tiffin plans'], ['reviews', 'Reviews'],
]

const pack = {
  liquid: ['Sealed for the ride', 'We heat-seal each gravy in its own food-grade cup and stand it upright in the delivery bag. Your gravy stays separate from the rest of the meal.'],
  rasam: ['A separate cup for rasam', 'Thin rasam gets its own spill-proof, heat-sealed cup. We pack it upright so it never soaks the rice or chapatis on the way.'],
  veg: ['From the morning market', 'We buy vegetables each morning for that day’s orders. Rotating the vegetables lets us use each fresh batch and reduce kitchen waste.'],
  rice: ['Hot from the steamer', 'We steam rice in small batches for each route and pack it minutes before dispatch. The gravy travels separately so the grains stay fluffy.'],
  bread: ['Straight off the tawa', 'We wrap the chapatis together while they’re warm, just before dispatch. The gravy goes into a separate heat-sealed cup.'],
  cold: ['Cool, crisp and separate', 'We seal chilled sides separately from the hot food. Crispy sides travel in a dry, moisture-lock pouch that stays closed until you eat.'],
  extra: ['A sweet finish at no extra cost', 'The kitchen portions the sweet into a separate lidded cup. It’s part of the daily meal price, with no extra charge.'],
  meal: ['What the meal price covers', 'We take orders directly and cook one menu a day. The ' + money(kitchen.price) + ' covers your food and packing. The order preview shows delivery separately.'],
}
const dish = (name, art, note, ingredients, service, short = name) =>
  ({ name, short, art, note, ingredients, service: pack[service] })
const sambar = (name, art, note, ingredients) =>
  dish(name, art, note, ingredients, 'liquid')
const rasam = (name, art, note, ingredients) => dish(name, art, note, ingredients, 'rasam')
const veg = (name, art, note, ingredients) =>
  dish(name, art, note, ingredients, 'veg')
const bread = (name, art, note, ingredients) =>
  dish('2 Chapatis + ' + name, art,
    'Hand-rolled chapatis puff on a hot tawa. ' + note, 'Whole wheat, ' + ingredients, 'bread', 'Chapatis + ' + name)
const rice = dish('Steamed Sona Masoori Rice', 'rice',
  'We rinse the grains and steam them in small batches for a soft, fluffy mound that soaks up every spoonful of sambar.',
  'Sona Masoori rice, filtered water', 'rice', 'Steamed Rice')
const tomato = rasam('Tomato Rasam', 'tomato',
  'Ripe tomatoes simmer with tamarind and hand-pounded spices. A quick curry leaf tempering finishes this light, tangy broth.',
  'Tomato, tamarind, pepper, coriander, cumin')
const curd = (side, ingredients) => dish('Curd, ' + side, 'curd',
  'We set thick curd overnight and pair it with ' + ingredients + '.', 'Milk, live curd culture, ' + ingredients,
  'cold', 'Curd & Sides')
const mango = curd('Appalam & Mango Pickle', 'urad dal appalam, raw mango pickle')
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
    rice, bread: bread('Veg Kurma', 'kurma', 'The kurma gets its creamy texture from a fresh coconut paste.',
      'carrot, green peas, coconut, fennel'),
    sides: mango, crisp: 'appalam', pickle: 'Mango',
  },
  {
    day: 'Tuesday',
    main: sambar('Keerai Pappu', 'spinach', 'Spinach cooks down into soft lentils. We mash the two together before adding a garlic and chilli tempering.',
      'Spinach, toor dal, garlic, dry chilli, cumin'),
    broth: rasam('Pepper-Jeera Rasam', 'pepper', 'We crack peppercorns and cumin by hand just before they go into the tamarind broth.',
      'Black pepper, cumin, tamarind, curry leaves'),
    veg: veg('Cabbage-Coconut Palya', 'cabbage', 'We quickly sauté ribbons of cabbage to keep their bite, then fold in fresh coconut.',
      'Cabbage, coconut, split urad dal, curry leaves'),
    rice, bread: bread('Aloo Masala', 'aloo', 'Soft potatoes and sweet onions simmer with ginger and turmeric.',
      'potato, onion, ginger, turmeric'),
    sides: dish('Majjige, Appalam & Garlic Pickle', 'majjige',
      'We whisk fresh curd with roasted cumin and coriander. A crunchy appalam and tangy garlic pickle round out the meal.',
      'Buttermilk, cumin, coriander, urad dal, garlic', 'cold', 'Majjige & Sides'),
    crisp: 'appalam', pickle: 'Garlic',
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
    bread: bread('Dal Tadka', 'dal', 'Yellow dal gets a final sizzling spoonful of garlic, cumin and chilli.',
      'toor dal, garlic, cumin, chilli'),
    sides: dish('Appalam & Lemon Pickle', 'appalam', 'A blistered lentil wafer and a spoonful of sharp lemon pickle bring crunch and tang.',
      'Urad dal, lemon, chilli, fenugreek', 'cold'),
    crisp: 'appalam', pickle: 'Lemon',
  },
  {
    day: 'Thursday',
    main: sambar('Mor Kuzhambu', 'mor', 'A mild buttermilk curry thickened with ground coconut and cumin, gently heated to keep it silky.',
      'Curd, ash gourd, coconut, cumin, turmeric'),
    broth: rasam('Garlic Rasam', 'garlic', 'Lightly crushed garlic and pepper infuse a thin tomato and tamarind broth.',
      'Garlic, pepper, tomato, tamarind, curry leaves'),
    veg: veg('Beetroot-Coconut Poriyal', 'beet', 'Small cubes of beetroot steam in their own juices before we add a generous pinch of coconut.',
      'Beetroot, coconut, mustard seeds, green chilli'),
    rice, bread: bread('Chana Masala', 'chana', 'Overnight-soaked chickpeas simmer in a spiced onion and tomato gravy.',
      'chickpeas, onion, tomato, ginger'),
    sides: curd('Fryums', 'crispy rice fryums'), crisp: 'fryums',
  },
  {
    day: 'Friday', special: 'Special',
    main: sambar('Tiffin Sambar', 'tiffin', 'A mellow, slightly sweet sambar with soft pumpkin, shallots and a fresh batch of roasted sambar podi.',
      'Toor dal, pumpkin, shallots, tamarind, curry leaves'),
    broth: tomato,
    veg: veg('Vazhakkai Roast', 'banana', 'Slices of raw banana roast on a wide tawa until golden, with curry leaves and a light coating of masala.',
      'Raw banana, chilli, turmeric, curry leaves'),
    rice: dish('Steamed Rice + Lemon Rice', 'rice', 'A sunny scoop of lemon rice sits beside plain Sona Masoori. We add fresh lemon juice after the rice cools slightly.',
      'Rice, lemon, peanuts, turmeric, curry leaves', 'rice', 'Rice + Lemon Rice'), scoop: 'lemon',
    bread: bread('Peas Kurma', 'peas', 'Tender green peas simmer in a light coconut and fennel gravy.', 'peas, coconut, fennel, onion'),
    sides: curd('Appalam', 'a crisp urad dal appalam'), crisp: 'appalam',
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
    rice, bread: bread('Homestyle Rajma', 'rajma', 'Kidney beans cook slowly in a rich tomato gravy until creamy.',
      'kidney beans, tomato, ginger, onion'),
    sides: curd('Mango Pickle', 'tangy raw mango pickle'), pickle: 'Mango',
  },
  {
    day: 'Sunday', special: 'Feast',
    main: sambar('Mysore Sambar', 'mysore', 'Roasted spices, lentils and coconut are ground together for a deep, fragrant Sunday sambar.',
      'Toor dal, shallots, coconut, tamarind, coriander seeds'),
    broth: rasam('Pepper Rasam', 'pepper', 'We hand-pound black pepper with garlic, then simmer it briefly in a bright tamarind broth.',
      'Black pepper, garlic, tamarind, coriander'),
    veg: veg('Potato Podimas', 'potato', 'Steamed potatoes are crumbled by hand, tossed with a mustard seed tempering and finished with lemon.',
      'Potato, turmeric, coconut, mustard seeds, lemon'),
    rice: dish('Steamed Rice + Puliyogare', 'rice', 'A small serving of tamarind rice, roasted peanuts and curry leaves accompanies the plain Sona Masoori.',
      'Rice, tamarind, peanuts, sesame, curry leaves', 'rice', 'Rice + Puliyogare'), scoop: 'puli',
    bread: bread('Rich Veg Gravy', 'rich', 'Mixed vegetables simmer in a thick tomato and cashew sauce.',
      'carrot, beans, peas, tomato, cashews'),
    sides: curd('Appalam', 'a crisp urad dal appalam'), crisp: 'appalam',
    sweet: sweet('Mini Semiya Payasam', 'payasam', 'Roasted vermicelli simmers in milk with cardamom. A few toasted cashews and raisins finish the cup.',
      'Milk, wheat vermicelli, cardamom, cashews, raisins'),
  },
]
export const spots = ['main', 'broth', 'veg', 'rice', 'bread', 'sides', 'bonus']
export const menu = week.map(day => {
  const entry = { ...day, bonus: day.sweet || dish(money(kitchen.price) + ' Complete Meals', 'meal',
    'Our ' + day.day + ' thali brings together ' + day.main.name + ', ' + day.broth.name + ' and four homestyle sides.',
    day.rice.short + ', wheat, vegetables, dal, dairy', 'meal', 'Complete Meals') }
  for (const spot of spots) {
    const nutrition = kitchen.nutrition[day.day + '.' + spot]
    entry[spot] = { ...entry[spot], nutrition }
  }
  return entry
})

export function matchZone(input, zones = kitchen.zones) {
  const value = input.trim().toLowerCase().replace(/[\s,-]+/g, '')
  return zones.find(([area, pin]) => {
    const name = area.toLowerCase().replaceAll(' ', '')
    return [name, pin, name + pin].includes(value)
  })
}
export function validArea(input, zones = kitchen.zones) {
  if (zones.length) return Boolean(matchZone(input, zones))
  return /^(?:[1-9][0-9]{5}|[\p{L}][\p{L}\p{M} .'-]{1,60})$/u.test(input.trim())
}

export function thaliItems(day, fullRice = false) {
  const bread = day.bread.name.replace(/^2 Chapatis \+ /, '')
  return [
    { id: 'rice', name: day.rice.short + (fullRice ? ' (extra)' : ''), art: 'rice' },
    ...['main', 'broth', 'veg'].map(id => ({ id, name: day[id].name, art: day[id].art })),
    { id: 'bread', name: fullRice ? bread : day.bread.name, art: fullRice ? day.bread.art : 'chapati' },
  ]
}

export function extras(day) {
  return [day.sides.name, day.sweet?.name].filter(Boolean).join(' · ')
}

export function bill(plan, quantity, preview = true) {
  const count = plan.meals * quantity
  const meals = count * kitchen.price
  // Multiple portions for the same place and time travel together.
  const drops = plan.meals
  const delivery = preview ? kitchen.demoDeliveryFee * drops : 0
  return { count, meals, drops, delivery, total: meals + delivery }
}
