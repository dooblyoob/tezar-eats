// Thursday menu for the design demo. Each row holds the full and short names, ID, two lines of copy and rotation angle.
const data = [
  [
    'Mor kuzhambu',
    'Kuzhambu',
    'mor',
    'A mild buttermilk curry with ash gourd, coconut',
    'and cumin, finished with a mustard seed tadka.',
    0,
  ],
  [
    'Garlic rasam',
    'Rasam',
    'garlic',
    'A light tomato and tamarind broth with crushed',
    'garlic, pepper and a curry leaf tempering.',
    -49,
  ],
  [
    'Beetroot poriyal',
    'Poriyal',
    'beet',
    'Diced beetroot steamed until tender and tossed',
    'with mustard seeds and freshly grated coconut.',
    -99,
  ],
  [
    'Steamed rice',
    'Rice',
    'rice',
    'Soft Sona Masoori rice, steamed in small batches',
    'to soak up the kuzhambu and rasam.',
    -230,
  ],
  [
    'Soft tawa chapatis',
    'Chapatis',
    'bread',
    'Two whole-wheat chapatis, rolled by hand and',
    'cooked on the tawa until lightly blistered.',
    -126,
  ],
  [
    'Chana masala',
    'Chana masala',
    'chana',
    'Chickpeas simmered in an onion and tomato',
    'gravy with ginger, cumin and garam masala.',
    -183,
  ],
  [
    'Thick curd',
    'Curd',
    'curd',
    'Cool, plain curd with a gentle tang. Try a',
    'spoonful with the last of your steamed rice.',
    -94,
  ],
  [
    'Crisp fryums',
    'Fryums',
    'fryums',
    'Crunchy rice wheels packed separately to',
    'keep them crisp until you sit down to eat.',
    -141,
  ],
]
const price = (n) => '₹' + Number(n).toLocaleString('en-IN')
const fee = 10
const unitPrice = 70
const total = () => qty * unitPrice + fee
