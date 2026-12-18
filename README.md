# Tezar Eats

A responsive vegetarian meal delivery site built with React, Vite, Tailwind CSS and Lucide. The illustrations, font and food textures are local assets.

## Pages and interaction

- Home uses a spinning thali to tell seven short stories about the service. Drag around the rim, flick it, tap a dish, or press Spin the thali. Use Tab to reach a dish, Enter or Space to select it, and the arrow keys to change the selected dish. Back to intro resets the plate.
- Weekly menu opens a separate hash route at `#menu`. Choose any day, explore a dish, or switch between the two information tabs. The weekly list, plans and reviews are on that route.
- Selecting a plan or Order opens a drawer. Review the quantity, day, lunch or dinner slot, rice preference and area. Each thali has five main dishes plus its listed sides. The food subtotal is the unit price multiplied by the number of meals. In preview mode, kitchen.demoDeliveryFee adds an illustrative ₹10 per scheduled delivery. Multiple portions delivered together share a charge. The demo amount never goes to WhatsApp. The preview copies the order locally. It never takes payment, stores addresses or sends messages on its own.

## Editing

Use **src/menuData.js** to change the weekly dishes, meal price, plans, time windows, logo paths and local service settings. The initial plate shows Monday’s offerings. Wednesday uses Bisibele Bath and Boondi Raita as the two main bowls. The extra gravy and crunchy sides share the associated dish controls. On Friday and Sunday the sweet takes the price badge’s place.

The visible TODOs correspond to data the kitchen still needs to provide.

- `kitchen.zones` accepts a list of pairs, each containing a neighbourhood name and a six-digit PIN as strings. Until supplied, input is checked for format only.
- `kitchen.whatsapp` accepts the kitchen number with country code, digits only. A number and configured zones enable a WhatsApp link in the review step. The customer sends the message and confirms the address directly with the kitchen. There is no payment processor or order database.
- `kitchen.nutrition` uses keys such as `Monday.main` with fields `portion` in g or ml, `kcal` and `protein` in grams. See `spots` for valid identifiers.
- Add the registration number to `kitchen.fssai` and consented quotes to `kitchen.reviews` with `quote`, `name` and `role`.
- Check the recipe notes, dietary labels, preparation practices and service promises with the kitchen before launch.

The standalone logo is **public/tezar-eats.svg**. The header, footer and drawer share its plate and lettering in **public/mark.svg** and **public/wordmark.svg**. The supplied desktop raster was left unchanged. Company background comes from [Tezar EV’s story](https://tezarelectric.com/our-story/). The interactive direction draws on [Lando Norris’s website](https://landonorris.com/). No assets were copied from either site.

## Development and testing

Use Node 24. Run `npm install` followed by `npm run dev` for development. Use `npm test` for data checks and `npm run build` for a production Vite build. Serve the resulting dist directory with `npm start` or any static web host. The hash routes require no server rewrite rules.

Run npm ci for a locked install. Vercel uses the Vite preset, npm run build and the dist directory.

See **artwork.md** for image prompts and **ThirdParty.md** for open-source notices.
