# Tezar Eats launch checklist

**Start with the kitchen contact, delivery rules and approved menu.** The site is a preview. People can explore the menu, enter delivery details and copy a summary. The kitchen receives no orders, takes no payments and stores no addresses through the website.

This checklist draws on the December 2026 proposal and the choices made for the website. Page numbers refer to `Tezar_proposal_sampleV1.pdf`. Tick each item once the person responsible has confirmed it.

## Already in the preview

- [x] Show the Tezar Eats logo, spinning thali and separate weekly menu. Open on the current day in India.
- [x] Show one vegetarian menu per day at ₹70 per thali. Offer lunch and dinner, with rice and two chapatis or extra rice.
- [x] Show one ₹10 **demo** delivery fee per drop. Two meals at the same address and time show ₹140 for food and ₹150 in total.
- [x] Limit the address choices to Prestige Jindal City. Allow a flat for regular orders and a flat or clubhouse for group requests.
- [x] Let visitors preview a bulk request by date, meal, quantity, address and kitchen note. Keep payment closed until approval.
- [x] Show Tezar Eats, Tezar EV and Tezar Electric in the company story. Leave subscriptions, coupons and discounts out of the launch menu.

## 1. Details to get from the kitchen

Use [src/menuData.js](src/menuData.js) for these settings. The current menu and illustrations are examples. The nutrition and contact details in the proposal mockups are also examples.

- [ ] The kitchen’s WhatsApp Business number with country code and a customer support number. Keep WhatsApp empty until the team is ready to receive requests.
  - Update `kitchen.whatsapp` and add a separate support field if needed.
- [ ] Company name, kitchen address, food registration or licence number, and contact for complaints. Confirm the name printed in the footer.
  - Update `kitchen.company`, `kitchen.fssai`, the footer and help section.
- [ ] Lunch 12:30–2:00 PM and dinner 7:30–9:00 PM, ordering cutoffs, service days, holidays and capacity per slot.
  - Update `kitchen.hours` and future availability rules.
- [ ] Actual delivery charge, whether ₹70 covers all taxes and packing, and the total shown on a receipt. Replace the demo fee before accepting orders.
  - Update `kitchen.price` and checkout. Keep `kitchen.demoDeliveryFee` for demos only.
- [ ] Prestige Jindal City tower and flat formats, entrances, clubhouse handover point and rider access. Check them on site.
  - Update `kitchen.community` and address validation.
- [ ] Daily dishes, ingredients, quantities in g or ml, chapati count, sweets, preparation and packaging claims. Confirm the full-rice option.
  - Update `week`, `pack` and the thali stories.
- [ ] Per-dish portion, kcal and protein. Get whole-thali kcal, protein, carbohydrate, fat and allergens, including changes for extra rice.
  - Update `kitchen.nutrition` and `kitchen.mealDetails`.
- [ ] Bulk minimum, notice period, approval contact, deposit, payment deadline, changes and cancellations.
  - Update the bulk section, FAQ and order review.
- [ ] Approved customer comments and permission to display each name and role.
  - Update `kitchen.reviews`.
- [ ] Real thali and packing photographs, brand assets, and confirmation of what distinguishes Tezar Electric from Tezar EV.
  - Update the food images and company story.

See pages 5, 9, 15, 17, 20, 22 and 23. Infantry Road is a proposed test area only. Keep it out of the public address list.

## 2. Before taking real orders

- [ ] Agree which channel receives the first orders. A WhatsApp link opens a message for the customer to send. It cannot confirm an order, reserve stock or collect payment.
- [ ] Confirm the business approvals, food licence, customer care details, refund and cancellation terms, and privacy notice with the responsible team. Publish the approved details.
- [ ] Validate addresses, service dates, cutoffs, stock and prices on the server. Today’s form only checks the destination a visitor selects and the format of the address.
- [ ] Give the kitchen a way to open or pause each service, update the menu and sold-out quantities, accept orders and approve or decline bulk requests.
- [ ] Choose the payment provider and company account. Test UPI, debit and credit cards, cash on delivery, failures and refunds. A failed payment must never create a paid order.
- [ ] Set up phone verification and SMS registration if using the proposed account flow. Keep browsing open to everyone.
- [ ] Confirm the kitchen and rider handoff, packing labels, order updates, delivery confirmation, cash reconciliation and customer support process.
- [ ] Remove demo pricing and preview wording only when the corresponding service works. Replace visible TODOs with approved facts.

See pages 6–9, 12, 16–17 and 20–22.

## 3. Launch checks

- [ ] Run `npm test` and `npm run build`. Check the live [homepage](https://tezar-eats.vercel.app/), [menu](https://tezar-eats.vercel.app/#menu) and [bulk requests](https://tezar-eats.vercel.app/#bulk) on mobile and desktop.
- [ ] Test a valid flat, an invalid address and a clubhouse request. Confirm an outside visitor can browse but cannot order.
- [ ] Check both slots, every weekday, extra rice, a sold-out meal and a date in the past. Compare the displayed totals with the approved rates.
- [ ] Run one real test delivery with the kitchen and rider. Confirm a bulk order cannot be paid for before approval.
- [ ] Check who can access customer details, how long data is kept, account deletion, backups and recovery. Keep credentials and customer records out of Git.

## 4. Wider app work to plan separately

The proposal describes these features beyond the current public website. See pages 8, 10–13, 18, 21 and 25–26.

- [ ] Customer accounts, past orders, kitchen and rider calling, status updates and separate food and delivery ratings.
- [ ] Kitchen dashboard, rider app, staff permissions, audit records and notifications.
- [ ] Android and iPhone releases, store accounts, company verification, device testing and release approvals.
- [ ] Live rider map during delivery and support chat with a way to contact a person.
- [ ] Original opening film, daily food video and approved Tezar brand pages. Include pause and skip controls.
- [ ] Decide whether to offer a referral reward. Leave it off until the business approves the rules.
