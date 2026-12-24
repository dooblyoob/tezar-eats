import React, { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { ShoppingBag, Menu, X, Play, ArrowUpRight, ArrowRight, Leaf, Sprout, Truck, CookingPot, HandCoins, Soup,
  Store, Route, CalendarDays, CheckCheck, MessageCircle, ChevronDown, ShieldCheck, Sun, Moon, Timer, Bike, PackageCheck } from 'lucide-react'
import { kitchen, menu, menuIndex, money, nav, menuNav, thaliItems, extras } from './menuData.js'
import Brand from './Brand.jsx'
import { Explore, Food, HomeHero } from './Thali.jsx'
import Order from './Order.jsx'
import kitchenVideo from '../mobile/media/menu.mp4'
import scooter from '../mobile/media/ev1.jpg'
import cooktop from '../mobile/media/cooktop.jpg'
import thali from '../mobile/media/plate3.webp'

const unitPrice = money(kitchen.price)
function Header({ order, onMenu }) {
  const links = onMenu ? menuNav : nav
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(onMenu ? 'menu' : 'home')
  const trigger = useRef()
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    function update() {
      const current = sections.filter(s => s.getBoundingClientRect().top < 136).pop()
      setActive(current?.id || links[0][0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [onMenu])
  return <header className="sticky top-0" onKeyDown={e => {
    if (open && e.key === 'Escape') { setOpen(false); trigger.current.focus() }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="wrap nav-bar flex items-center justify-between">
      <a href="#home" className="flex" onClick={() => setOpen(false)}><Brand /></a>
      <nav id="navigation" className={open ? 'expanded' : ''} aria-label="Main">
        {links.map(([id, label]) => <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-2">
        {onMenu ? <button className="cta" onClick={() => {setOpen(false); order('regular')}}><ShoppingBag size={18} />Order {unitPrice} meals</button> :
          <a className="cta" href="#menu" onClick={() => setOpen(false)}><CalendarDays size={18}/>Weekly menu<ArrowUpRight size={16}/></a>}
        <button ref={trigger} className="mobile-toggle icon-button" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>
}

const reasons = [
  [Store, 'Order direct', 'Your order goes straight to our kitchen. There’s no aggregator commission in the price.'],
  [Sprout, 'One menu a day', 'We buy produce for one daily menu and cook to the order count, cutting down on waste.'],
  [CookingPot, 'A shared kitchen', 'Cooking in batches lets one team share equipment, keep worktops clean and check each meal.'],
  [Route, 'Shared delivery routes', 'We group deliveries by tower at ' + kitchen.community + '. Riders can bring several neighbours their meals on the same trip.'],
]
const questions = [
  ['Where can I get a thali?', 'Our first delivery area is ' + kitchen.community + '. Anyone can browse the menu. Delivery depends on the address you choose, so you can plan a meal even when you’re away from home.'],
  ['What does ' + unitPrice + ' cover?', 'The price includes your thali and packaging. The preview adds a sample ' + money(kitchen.demoDeliveryFee) + ' delivery fee once for all meals going to the same address at the same time. The kitchen has yet to confirm the actual fee.'],
  ['Can I choose just rice?', 'Choose Full Rice when ordering. We replace the two chapatis with an extra portion of rice and keep the side gravy.'],
  ['Can I order for a gathering?', 'Choose Bulk request and enter a date, quantity and delivery address. The kitchen will check availability and discuss the details by phone or WhatsApp. Payment comes after the kitchen approves the request.'],
  ['What if I have a food allergy?', 'Our kitchen handles milk, wheat, peanuts, sesame and cashews. Check the ingredients for the day and confirm the full recipe with the kitchen before ordering.'],
  ['Can I place an order today?', 'This is a preview. You can check a total and copy your request. Orders and payments are still closed. We plan to offer UPI, debit and credit cards, and cash on delivery.'],
]
function WeeklyMenu({ index, pick }) {
  return <section className="section wrap" id="weekly">
    <div className="section-heading">
      <div className="eyebrow"><CalendarDays size={17}/>Seven days, seven menus</div>
      <h2>What’s cooking this week?</h2>
    </div>
    <div className="weekly">
      {menu.map((d, i) => <button className="menu-row" key={d.day} aria-label={'Explore ' + d.day + ' meals'} aria-pressed={i === index}
        onClick={() => pick(i)}>
        <span className="menu-day">{d.day}{d.special && <small>{d.special}</small>}</span>
        <span className="sample"><Food art={d.main.art}/></span>
        <span className="menu-detail">
          <strong>{thaliItems(d).map(item => item.name).join(' · ')}</strong>
          <span>With {extras(d)}</span>
        </span>
        <span className="round-arrow"><ArrowUpRight size={19}/></span>
      </button>)}
    </div>
  </section>
}

function Value() {
  return <section className="section green-section" id="price">
    <div className="wrap">
      <div className="section-heading"><div className="eyebrow"><HandCoins size={18}/>Our pricing</div>
        <h2>How is it just <em>{unitPrice}?</em></h2></div>
      <div className="why-grid grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(([Icon, name, description]) => <article key={name}>
          <Icon size={34} strokeWidth={1.5}/><h3>{name}</h3><p>{description}</p>
        </article>)}
      </div>
    </div>
  </section>
}
function BulkOrders({ order }) {
  return <section className="section wrap bulk-section" id="bulk">
    <div>
      <div className="eyebrow"><Soup size={18}/>Bulk orders</div>
      <h2>Feeding a group?</h2>
      <p>Choose lunch or dinner for a family gathering or a clubhouse event. Everyone gets the day’s thali at {unitPrice} per person.</p>
      <button className="cta" onClick={() => order('bulk')}>Build a bulk request <ArrowRight size={17}/></button>
    </div>
    <ol>
      <li><h3>Tell us what you need</h3><p>Choose the date, number of thalis and a delivery address inside {kitchen.community}.</p></li>
      <li><h3>Discuss it with the kitchen</h3><p>The team checks availability and goes over your notes by phone or WhatsApp.</p></li>
      <li><h3>Pay after approval</h3><p>The kitchen confirms the quantity, time and total first. This preview takes no payment.</p></li>
    </ol>
  </section>
}

function Delivery() {
  return <section id="delivery" className="delivery section">
    <div className="wrap grid md:grid-cols-2 gap-10">
      <div><div className="eyebrow"><ShieldCheck size={17}/>Kitchen & delivery</div>
        <h2>From stove to doorstep</h2>
        <p>We’re starting with delivery inside <b>{kitchen.community}</b>. Here are the planned delivery times.</p>
        <div className="slots flex gap-6">
          {kitchen.hours.map(({label, time}, i) => <div key={label}>{i ? <Moon/> : <Sun/>}<b>{label}</b><span>{time}</span></div>)}
        </div>
        <small>FSSAI registration · {kitchen.fssai || 'TODO · Add the registration number'}</small>
      </div>
      <ol>{[
        [Timer,'Before each service','We wash vegetables, grind spices in-house and cook with RO-filtered water.'],
        [PackageCheck,'Minutes before dispatch','We seal gravies in separate cups, pack crisp sides in dry pouches and check each label against the tower, flat and number of thalis.'],
        [Bike,'During your delivery slot','The rider brings your order to the agreed address inside the community and hands it to you in person.'],
      ].map(([Icon, title, text]) => <li key={title} className="flex gap-5"><Icon size={25}/><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div>
  </section>
}
function Reviews() {
  return <section className="wrap review-section" id="reviews">
    <h2>Customer reviews</h2>
    {kitchen.reviews.length === 0
      ? <p className="todo">TODO · Add customer reviews with permission.</p>
      : kitchen.reviews.map(({name, role, quote}) => (
        <figure key={name}>
          <blockquote>“{quote}”</blockquote>
          <figcaption>{name} · {role}</figcaption>
        </figure>
      ))}
  </section>
}
function FAQ() {
  return <section className="wrap section"><div className="faq" id="faq">
      <h2>Common questions</h2>
      {questions.map(([q,a]) => <details key={q} name="faq"><summary className="flex justify-between items-center">{q}<ChevronDown size={19}/></summary>
        <p>{a}</p></details>)}
    </div>
  </section>
}
function Footer({ order, onMenu }) {
  return <footer><div className="wrap">
    <div className="footer-grid grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <div><a href="#home"><Brand/></a><p>Homestyle South Indian meals for {kitchen.community}.</p></div>
      <div><b>Explore</b>{nav.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      <div><b>Planned delivery</b>{kitchen.hours.map(s => <p key={s.label}>{s.label} · {s.time}</p>)}<a href="#faq">Common questions</a></div>
      {onMenu ? <div><b>Quick order</b>
        {kitchen.whatsapp ? <a href={'https://wa.me/' + kitchen.whatsapp} className="inline-flex items-center gap-2"><MessageCircle size={16}/>Order on WhatsApp</a> :
          <p>TODO · Add the kitchen’s WhatsApp number</p>}
        <button onClick={() => order('regular')} className="text-button">Build an order <ArrowRight size={16}/></button>
      </div> : <div><b>Our meals</b><a href="#menu">Weekly menu</a><a href="#bulk">Bulk orders</a><a href="#reviews">Reviews</a></div>}
    </div>
    <small>© {new Date().getFullYear()} {kitchen.name} · {kitchen.company}</small>
  </div></footer>
}

const brands = [
  { id: 'story', name: 'Tezar Eats', image: thali, alt: 'Vegetarian thali on a banana leaf' },
  { id: 'tezar-ev', name: 'Tezar EV', image: scooter, alt: 'Tezar electric scooter' },
  { id: 'tezar-electric', name: 'Tezar Electric', image: cooktop, alt: 'Tezar infrared cooktop' },
]
const familyPage = route => brands.some(({ id }) => id === route)

function KitchenFilm() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  function play() {
    setStarted(true)
    ref.current.play().then(() => ref.current?.focus({ preventScroll: true }))
      .catch(() => setStarted(false))
  }
  return <>
    <video ref={ref} src={kitchenVideo} poster="./food/kitchen.webp" controls={started}
      aria-label="Silent kitchen preview. Sambar pours into a steel bowl, then a thali spins."
      playsInline muted preload="none" onError={() => setFailed(true)}
      onEnded={() => { ref.current.load(); setStarted(false) }}/>
    {!started && !failed &&
      <button type="button" className="play-film" onClick={play} aria-label="Play the kitchen video">
        <Play size={19} fill="currentColor" /> Inside our kitchen
      </button>}
    {failed && <a className="play-film" href={kitchenVideo}>Open kitchen video</a>}
  </>
}

function Story({ route }) {
  const brand = brands.find(({ id }) => id === route) || brands[0]
  const current = brand.id
  return <section className="section wrap about grid md:grid-cols-2 items-center" id="story">
    <div className={'photo ' + current}>
      {current === 'story' ? <KitchenFilm/> : <img src={brand.image} alt={brand.alt}/>}
    </div>
    <div>
      <div className="eyebrow"><Sprout size={18}/>The Tezar family</div>
      <div className="family-links flex" role="group" aria-label="Our brands">
        {brands.map(({ id, name, image }) => <a href={'#' + id} key={id}
          aria-current={current === id ? 'page' : undefined}>
          <span className={'brand-image ' + id}><img src={image} loading="lazy" alt=""/></span>
          {name}
        </a>)}
      </div>
      <div aria-live="polite">
        {current === 'story' && <>
          <h2>Cooking for our<br/>neighbours.</h2>
          <p>Tezar Eats is the cloud kitchen in the Tezar family. We’re starting with one community, {kitchen.community}, and one vegetarian thali a day.</p>
          <p>We cook a fresh batch for lunch and another for dinner. The dishes change through the week, from drumstick sambar on Monday to a spoonful of payasam on Sunday. Each thali stays at {unitPrice}.</p>
          <a className="text-button" href="#menu">See today’s thali <ArrowUpRight size={18}/></a>
        </>}
        {current === 'tezar-ev' && <>
          <h2>Tezar EV</h2>
          <p>Tezar EV builds electric two-wheelers in Karnataka. Its scooters are already on sale, and you can explore the range on the Tezar website.</p>
          <p>Tezar EV is coming soon to the Tezar app.</p>
          <a className="text-button" href="https://tezarelectric.com/" rel="noreferrer" target="_blank">Explore the scooters <ArrowUpRight size={18}/></a>
        </>}
        {current === 'tezar-electric' && <>
          <h2>Tezar Electric</h2>
          <p>The Tezar Electric infrared cooktop is part of the family too. See the product listing for cookware, controls and specifications.</p>
          <a className="text-button" href="https://www.amazon.in/dp/B0HM86LXL3" rel="noreferrer" target="_blank">View the cooktop <ArrowUpRight size={18}/></a>
        </>}
      </div>
    </div>
  </section>
}

function currentRoute() {
  const hash = window.location.hash.slice(1)
  return hash === 'plans' ? 'bulk' : hash || 'home'
}

export default function App() {
  const [route, setRoute] = useState(currentRoute)
  const onMenu = ['menu', 'weekly', 'bulk', 'reviews'].includes(route)
  useEffect(() => {
    const change = () => setRoute(currentRoute())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useLayoutEffect(() => {
    document.title = kitchen.name + (onMenu ? ' • Weekly Menu' : ' • Homestyle Meals')
    const target = document.getElementById(familyPage(route) ? 'story' : route)
    if (target) target.scrollIntoView({behavior: 'instant'})
    else window.scrollTo(0,0)
  }, [route])
  const today = menuIndex()
  const [index, selectDay] = useState(today)
  useEffect(() => {
    if (!onMenu) selectDay(today)
  }, [onMenu, today])
  const [mode, order] = useState(null)
  const trigger = useRef(null)
  function showOrder(kind) {
    trigger.current = document.activeElement
    order(kind)
  }
  function closeOrder() {
    order(null)
    requestAnimationFrame(() => trigger.current?.focus({preventScroll:true}))
  }
  function explore(i) {
    selectDay(i)
    if (window.location.hash === '#menu') document.getElementById('menu').scrollIntoView()
    else window.location.hash = 'menu'
    document.querySelectorAll('.days button')[i].focus({preventScroll:true})
  }
  return <>
    <a className="skip-link" href={onMenu ? '#menu' : '#home'}>Skip to content</a>
    <Header order={showOrder} onMenu={onMenu} />
    <main>
      {onMenu ? <>
        <Explore index={index} onDay={selectDay} />
        <WeeklyMenu index={index} pick={explore} />
        <BulkOrders order={showOrder}/><Reviews/>
      </> : <>
        <HomeHero key={today} day={menu[today]} />
        <div className="perks"><div className="wrap grid grid-cols-2 md:grid-cols-4">
          {[[Leaf,'100% vegetarian'],[CookingPot,'Cooked fresh daily'],[Truck,'Local delivery'],[CheckCheck,'No hidden fees']].map(([Icon, text]) =>
            <div className="flex items-center justify-center gap-3" key={text}><Icon size={26} strokeWidth={1.65}/>{text}</div>)}
        </div></div>
        <Story route={route} />
        <Value/><Delivery/><FAQ/>
        <section className="home-link wrap flex items-center justify-between gap-6 flex-wrap">
          <h2>What’s cooking today?</h2>
          <a href="#menu" className="cta">Explore the weekly menu <ArrowRight size={18}/></a>
        </section>
      </>}
    </main>
    <Footer order={showOrder} onMenu={onMenu}/>
    {mode !== null && <Order initial={mode} index={index} close={closeOrder}/>}
  </>
}
