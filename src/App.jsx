import React, { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { ShoppingBag, Menu, X, ArrowUpRight, ArrowRight, Leaf, Sprout, Truck, CookingPot, HandCoins, Soup,
  Store, Route, CalendarDays, CheckCheck, MessageCircle, ChevronDown, ShieldCheck, Sun, Moon, Timer, Bike, PackageCheck } from 'lucide-react'
import { kitchen, menu, plans, money, nav, menuNav, thaliItems, extras } from './menuData.js'
import Brand from './Brand.jsx'
import { Explore, Food, HomeHero } from './Thali.jsx'
import Order from './Order.jsx'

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
        {onMenu ? <button className="cta" onClick={() => {setOpen(false); order(0)}}><ShoppingBag size={18} />Order {unitPrice} meals</button> :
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
  [Route, 'Shared delivery routes', 'We group nearby homes, offices and hostels on one route. Meals going to the same address travel together.'],
]
const questions = [
  ['What does ' + unitPrice + ' cover?', 'The thali and its packaging. The preview uses a sample delivery fee of ' + money(kitchen.demoDeliveryFee) + ' per stop. It is an example only. TODO · Confirm delivery charges with the kitchen.'],
  ['Where do you deliver?', kitchen.zones.length
    ? 'We deliver to ' + kitchen.zones.map(z => z.join(' ')).join(', ') + '. Enter your area or PIN when you order.'
    : 'TODO · Add the neighbourhoods and PIN codes served by the kitchen.'],
  ['Can I choose just rice?', 'Choose Full Rice when ordering. We replace the two chapatis with an extra portion of rice and keep the side gravy.'],
  ['Can I pause a tiffin pass?', 'Yes. Let the kitchen know before your next batch is prepared. Unused meals stay on your pass and you can restart on a day that suits you.'],
  ['Do you cater to food allergies?', 'Our vegetarian kitchen handles milk, wheat, peanuts, sesame and tree nuts. The ingredient lists are highlights only. Check the full recipe with the kitchen before ordering if you have allergies.'],
  ['How do I confirm my order?', kitchen.whatsapp && kitchen.zones.length ? 'Review your selection, then send the prepared WhatsApp message. The kitchen will confirm your delivery address and day.' :
    'You can review the total and copy your order summary. TODO · Confirm delivery areas and connect the kitchen’s WhatsApp number.'],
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
function Plans({ order }) {
  return <section className="section wrap" id="plans">
    <div className="section-heading">
      <div className="eyebrow"><Soup size={17}/>Lunch or dinner</div>
      <h2>Flexible tiffin plans</h2>
      <p>Every meal is {unitPrice}. Choose how often you’d like us to cook.</p>
    </div>
    <div className="plan-list">
      {plans.map((p, i) => (
        <article key={p.name} className="plan">
          <div><h3>{p.name}</h3><p>{p.perks.join(' · ')}</p></div>
          <div className="plan-price">
            {money(kitchen.price * p.meals)}
            <span> / {p.meals} {i ? 'meals' : 'meal'}</span>
          </div>
          <button className="cta" onClick={() => order(i)}>
            {['Try one meal','Choose weekly','Choose monthly'][i]} <ArrowRight size={17}/>
          </button>
        </article>
      ))}
    </div>
  </section>
}

function Delivery() {
  return <section id="delivery" className="delivery section">
    <div className="wrap grid md:grid-cols-2 gap-10">
      <div><div className="eyebrow"><ShieldCheck size={17}/>Kitchen & delivery</div>
        <h2>From stove to doorstep</h2>
        <div className="slots flex gap-6">
          {kitchen.hours.map(({label, time}, i) => <div key={label}>{i ? <Moon/> : <Sun/>}<b>{label}</b><span>{time}</span></div>)}
        </div>
        <small>FSSAI registration · {kitchen.fssai || 'TODO · Add the registration number'}</small>
      </div>
      <ol>{[
        [Timer,'Before each service','We wash vegetables, grind spices in-house and cook with RO-filtered water.'],
        [PackageCheck,'Minutes before dispatch','We portion the hot food, heat-seal gravies in food-grade cups and tuck crisp sides into moisture-lock pouches.'],
        [Bike,'During your delivery slot','Our riders follow a neighbourhood route to bring your meal to the agreed drop-off point.'],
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
      <div><a href="#home"><Brand/></a><p>Homestyle South Indian meals, every day of the week.</p></div>
      <div><b>Explore</b>{nav.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
      <div><b>Service hours</b>{kitchen.hours.map(s => <p key={s.label}>{s.label} · {s.time}</p>)}<a href="#faq">Common questions</a></div>
      {onMenu ? <div><b>Quick order</b>
        {kitchen.whatsapp ? <a href={'https://wa.me/' + kitchen.whatsapp} className="inline-flex items-center gap-2"><MessageCircle size={16}/>Order on WhatsApp</a> :
          <p>TODO · Add the kitchen’s WhatsApp number</p>}
        <button onClick={() => order(0)} className="text-button">Build an order <ArrowRight size={16}/></button>
      </div> : <div><b>Our meals</b><a href="#menu">Weekly menu</a><a href="#plans">Tiffin plans</a><a href="#reviews">Reviews</a></div>}
    </div>
    <small>© {new Date().getFullYear()} {kitchen.name}</small>
  </div></footer>
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || 'home')
  const onMenu = ['menu', 'weekly', 'plans', 'reviews'].includes(route)
  useEffect(() => {
    const change = () => setRoute(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useLayoutEffect(() => {
    document.title = kitchen.name + (onMenu ? ' • Weekly Menu' : ' • Homestyle Meals')
    const target = document.getElementById(route)
    if (target) target.scrollIntoView({behavior: 'instant'})
    else window.scrollTo(0,0)
  }, [route])
  const [index, selectDay] = useState(0)
  const [plan, order] = useState(null)
  const trigger = useRef(null)
  function showOrder(i) {
    trigger.current = document.activeElement
    order(i)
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
        <Plans order={showOrder}/><Reviews/>
      </> : <>
        <HomeHero />
        <div className="perks"><div className="wrap grid grid-cols-2 md:grid-cols-4">
          {[[Leaf,'100% vegetarian'],[CookingPot,'Cooked fresh daily'],[Truck,'Local delivery'],[CheckCheck,'No hidden fees']].map(([Icon, text]) =>
            <div className="flex items-center justify-center gap-3" key={text}><Icon size={26} strokeWidth={1.65}/>{text}</div>)}
        </div></div>
        <section className="section wrap about grid md:grid-cols-2 items-center" id="story">
          <div className="photo"><img src="./food/kitchen.webp" width="1536" height="1024" alt="Fresh drumstick sambar being ladled into a steel katori" /></div>
          <div>
            <div className="eyebrow"><Sprout size={18}/>Our story</div>
            <h2>Everyday meals,<br/>the Tezar way.</h2>
            <p>Our kitchen cooks one vegetarian menu a day. We make a fresh batch for lunch, then start again for dinner. That way, you can have a hot meal between classes or after work.</p>
            <p>Our parent brand, Tezar EV, began in 2020 and builds electric two-wheelers in Karnataka. We share its focus on affordability. For us, that means five dishes and sides for {unitPrice}.</p>
            <a className="text-button" href="https://tezarelectric.com/our-story/" rel="noreferrer" target="_blank">Meet Tezar EV <ArrowUpRight size={18}/></a>
          </div>
        </section>
        <Value/><Delivery/><FAQ/>
        <section className="home-link wrap flex items-center justify-between gap-6 flex-wrap">
          <h2>What’s for lunch?</h2>
          <a href="#menu" className="cta">Explore the weekly menu <ArrowRight size={18}/></a>
        </section>
      </>}
    </main>
    <Footer order={showOrder} onMenu={onMenu}/>
    {plan !== null && <Order initial={plan} index={index} close={closeOrder}/>}
  </>
}
