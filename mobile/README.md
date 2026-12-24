# Tezar Eats mobile prototype

[Open the Figma prototype](https://www.figma.com/proto/EVIrflIfMwgXh25uF1FG3J/Tezar-Eats---Mobile?node-id=1-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A1) or [edit the Figma draft](https://www.figma.com/design/EVIrflIfMwgXh25uF1FG3J/Tezar-Eats---Mobile?node-id=0-1) with the appropriate Figma account. The Figma frames cover sample choices. The local app lets you spin the plate freely, enter values, and keep your selections across screens.

## Run the interface

From the checkout root, run `npm ci` and then `npm run build:mobile`. Open `mobile/dist/index.html` in a browser. The asset bundle is self-contained and works offline. Only the two product links need internet access. The main website build stays separate.

- Open Menu. Tap any of the eight food markers or thumbnails, drag the thali, or use the arrow keys.
- Review quantity, rice preference, delivery slot, demo address and payment. The sample price is ₹70 per meal plus ₹10 per drop.
- Press Place order to see the kitchen, packing, delivery on foot and doorstep illustrations. Use the timeline to revisit a step or Preview to replay.
- Open the wallet by the profile icon. Add ₹80 in demo funds and choose Tezar wallet at checkout to try a wallet payment.
- Reload to clear the demo name, address, funds and order. Use sample details only.

The menu is a fixed Thursday example. Billing, top-ups and order updates run in memory. The five-minute estimate is sample copy. This prototype collects no payment credentials and sends no orders.

## Editing

- `menuData.js` holds the separate food descriptions, prices and spin positions.
- `views.js` draws the SVG screens and controls. `actions.js` handles touch, keyboard and order state.
- `scenes.js` draws one animated SVG at a time. The illustrations honor reduced motion.
- `build.cjs` combines the screens, Lucide icons rendered with React, local images, fonts and video.
- Run `npm test` to check all eight targets and the order total.

The Tezar brand artwork and kitchen image come from the website. Product references come from [Tezar EV](https://tezarelectric.com/) and the [Tezar Electric cooktop listing](https://www.amazon.in/dp/B0HM86LXL3). Confirm media rights before public use. The Poppins license is in `media/OFL.txt`. See the project’s ThirdParty.md for Lucide and React notices.
