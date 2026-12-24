# Tezar Eats

A responsive vegetarian meal delivery preview built with React, Vite, Tailwind CSS and Lucide. The Outfit font, illustrations and food textures are hosted locally. See the [launch checklist](TODO.md) for business decisions and pending integrations.

## Pages and interaction

- The homepage shows the current thali in India. Drag around the rim, flick it or use Spin the thali. Tab moves focus to a dish, Enter or Space selects it, and the arrow keys change the selection. Back to intro resets the plate.
- The story links at `#story`, `#tezar-ev` and `#tezar-electric` introduce the Tezar family. Play the eight-second silent kitchen preview from Our story or choose the scooter or cooktop image to explore that product.
- The menu at `#menu` opens on the kitchen’s current weekday. It includes all seven days, a portion and allergen disclosure, eight to ten individual dishes per plate and two information tabs for each selection. The plate and thumbnails share the same 62 dish selections across the week. Selecting a dish turns the plate. Weekly and order summaries still group the courses. The weekly list, bulk requests and reviews have the anchors `#weekly`, `#bulk` and `#reviews`.
- The order drawer opens on the next occurrence of the selected weekday. Changing the date updates the menu for regular and bulk requests. A flat needs a tower and flat number. Only a bulk request can use the clubhouse. Selecting an outside destination leaves browsing available and blocks review.
- This is a client-side preview. The address fields describe a destination declared by the visitor. No verified tower list, location service, kitchen approval system, payment collection or order database is connected. Customers can copy a summary locally.

## Editing

Update [src/menuData.js](src/menuData.js) for service information, prices and recipes. The lunch and dinner slots and the illustrative fee are the confirmed website preview choices.

- `kitchen.price` is per thali. `kitchen.demoDeliveryFee` applies once per shared delivery. A preview of 40 meals at ₹70 shows ₹2,800 in food, ₹10 demo delivery and ₹2,810 total.
- `kitchen.community`, `kitchen.timeZone` and `kitchen.hours` set the service area, calendar and time windows. Confirm the tower list with the kitchen before implementing live address validation.
- `kitchen.whatsapp` accepts the kitchen number with country code, digits only. A configured number enables a customer-initiated WhatsApp request. The message leaves the demo fee out and asks for delivery charges to be confirmed. Review preview wording and policy text before turning on enquiries.
- `kitchen.nutrition` uses keys such as `Monday.main` with `portion` in g or ml, `kcal` and `protein` in grams. See `spots` for valid identifiers. Use `chapatis` and `gravy` separately. Optional dishes use `curd`, `crisp`, `pickle`, `scoop` and `bonus` for a Friday or Sunday sweet.
- `kitchen.mealDetails` takes weekday keys such as `Friday`. Approved values for the standard thali have numeric `kcal`, `protein`, `carbs`, and `fat` fields plus a plain-text `allergens` list.
- Use `kitchen.fssai` for the registration number. Add approved entries containing `name`, `role` and `quote` to `kitchen.reviews`.

The standalone logo is **public/tezar-eats.svg**. The header, footer and drawer share its plate and lettering in **public/mark.svg** and **public/wordmark.svg**. The supplied desktop raster was left unchanged. Company background comes from [Tezar EV’s story](https://tezarelectric.com/our-story/). The interactive direction draws on [Lando Norris’s website](https://landonorris.com/). No assets were copied from either site.

## Development and testing

Use Node 24. Run `npm install` followed by `npm run dev` for development. Use `npm test` for data checks and `npm run build` for a production Vite build. Serve the resulting dist directory with `npm start` or any static web host. The hash routes require no server rewrite rules.

Run npm ci for a locked install. Vercel uses the Vite preset, npm run build and the dist directory.

See **artwork.md** for image prompts and **ThirdParty.md** for open-source notices.
