import React, { useEffect, useState, useRef } from 'react'
import { Check, Plus, CookingPot, Truck, Flame, Scale, Wheat, Leaf, ShieldCheck, CircleCheck, RotateCw, Droplet, ArrowUpRight, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import useSpin from './useSpin.js'
import { kitchen, money, menu, menuIndex } from './menuData.js'

const sheets = {
  classics: ['drumstick', 'tomato', 'beans', 'rice', 'chapati', 'appalam', 'curd', 'kurma', 'pickle'],
  rotation: ['spinach', 'cabbage', 'aloo', 'majjige', 'bisi', 'raita', 'okra', 'dal', 'mor', 'beet', 'chana', 'banana', 'peas', 'ivy', 'rajma', 'potato'],
  specials: ['lemon', 'puli', 'fryums', 'kesari', 'payasam', 'pepper', 'mixed', 'mysore', 'rich'],
  garnish: ['leaf', 'curry', 'chilli', 'herb'],
}
const previews = import.meta.glob('../mobile/media/plate*.webp', { eager: true, query: '?url', import: 'default' })
const loaded = new Set()
const texture = {}
for (const [key, foods] of Object.entries(sheets)) {
  const n = Math.sqrt(foods.length)
  const src = './food/' + key + '.webp'
  foods.forEach((name, i) => {
    texture[name] = {
      src,
      style: {
        backgroundImage: 'url(' + src + ')',
        backgroundSize: n * 100 + '%',
        backgroundPosition: (i % n) * 100 / (n - 1) + '% ' + Math.floor(i / n) * 100 / (n - 1) + '%',
      },
    }
  })
}
function variant(art, filter, rotate) {
  const { src, style } = texture[art]
  return { src, style: { ...style, filter, rotate } }
}
texture.tiffin = variant('mixed', 'saturate(1.15) brightness(1.09)', '62deg')
texture.garlic = variant('tomato', 'hue-rotate(13deg) brightness(.93)', '120deg')
texture.jeera = variant('pepper', 'brightness(1.24)', '-54deg')

// Show the mobile app’s complete plate until the interactive layers are decoded.
function usePlatePreview(day) {
  const [pending] = useState(() => {
    const sources = new Set([texture.leaf.src, ...day.dishes.map(id => texture[day[id].art].src)])
    return [...sources].filter(src => !loaded.has(src))
  })
  const [ready, setReady] = useState(!pending.length)
  useEffect(() => {
    if (!pending.length) return
    let active = true
    Promise.all(pending.map(async src => {
      const image = new Image()
      image.src = src
      await image.decode()
      loaded.add(src)
    })).then(() => {
      if (active) setReady(true)
    }).catch(() => {
      // A failed sheet leaves the matching preview and all dish buttons usable.
    })
    return () => { active = false }
  }, [pending])
  return ready ? null : previews['../mobile/media/plate' + menu.indexOf(day) + '.webp']
}

export function Food({ art, className = '' }) {
  return <span aria-hidden="true" className={'texture art-' + art + ' ' + className} style={texture[art].style} />
}

function sentenceCase(label) {
  return label.split(' ').map((word, i) =>
    !i || ['Sona','Masoori','Mysore'].includes(word) ? word : word.toLowerCase()
  ).join(' ')
}

const hot = ['main', 'broth', 'chapatis', 'gravy', 'rice']
function Steam() {
  return <svg className="steam" viewBox="0 0 90 80" aria-hidden="true">
    {[20, 45, 70].map(x => <path key={x} d={`M${x} 77q-13-16 0-34t-2-36`} />)}
  </svg>
}

function PriceSeal() {
  const contour = Array.from({ length: 96 }, (_, i) => {
    const angle = Math.PI * i / 48
    const r = 48 + 1.5 * Math.cos(i * Math.PI / 2)
    return [50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r].join(',')
  })
  return <span className="seal" aria-hidden="true">
    <svg viewBox="0 0 100 100"><polygon points={contour.join(' ')} fill="#ffc23a" />
      <circle cx="50" cy="50" r="43" stroke="#54390b" opacity=".65" fill="none" strokeWidth=".85" strokeDasharray="1.8 2.2" />
    </svg>
    <span>COMPLETE</span><strong>{money(kitchen.price)}</strong><span>MEALS</span>
  </span>
}

function Bowl({ art }) {
  return <span className="bowl"><Food art={art} /></span>
}

function Serving({ item }) {
  if (item.art === 'meal') return <img src={kitchen.mark} alt="" />
  if (['rice','chapati','pickle','fryums','appalam','lemon','puli'].includes(item.art)) {
    return <Food art={item.art} className={item.art === 'pickle' ? item.name.split(' ')[0] : ''} />
  }
  return <Bowl art={item.art} />
}

function DishButton({ id, day, selected, choose }) {
  const item = day[id]
  const seal = item.art === 'meal'
  const type = seal ? 'price-spot' : id === 'bonus' ? 'sweet' : ''
  return <button type="button" className={`dish ${id} ${type}`} data-dish={id}
    aria-label={sentenceCase(item.name)} aria-pressed={selected === id}
    aria-controls="dish-panel" onClick={() => choose(id)}>
    {seal ? <span className="upright"><PriceSeal /></span> : <>
      <span className="food-layer"><Serving item={item}/></span>
      <span className="upright">
        {hot.includes(id) && item.art !== 'raita' && <Steam />}
        <span className="pin">{selected === id ? <Check /> : <Plus />}</span>
        <span className="tip" aria-hidden="true">{sentenceCase(item.short)}</span>
      </span>
    </>}
  </button>
}

function Plate({ day, selected, choose, events, home }) {
  const preview = usePlatePreview(day)
  const [previewLoaded, setPreviewLoaded] = useState(false)
  const loading = Boolean(preview && !previewLoaded)
  return <div className="showcase">
    <div className="plate-wrap">
      <Food art="curry" className="curry-sprig" />
      <Food art="chilli" className="chilli-one" />
      <Food art="chilli" className="chilli-two" />
      <span className="spices" aria-hidden="true" />
      <div className="plate" {...events} role="group" aria-busy={loading} aria-label={day.day + ' thali. Choose a dish for details.'}>
        <div className="rotor">
          {preview && <img className="plate-preview" src={preview} fetchpriority="high" alt=""
            onLoad={() => setPreviewLoaded(true)} onError={() => setPreviewLoaded(true)} />}
          <div className="steel"><div className="well"><Food art="leaf" /></div></div>
          <div key={day.day} className="dish-layout">
            {day.spots.map(id => <DishButton key={id} id={id} day={day} selected={selected} choose={choose}/>)}
          </div>
        </div>
      </div>
    </div>
    <div className="tap-note flex items-center justify-center gap-2">
      <RotateCw size={20} strokeWidth={1.8} aria-hidden="true" />{home ? 'Drag to spin, tap to discover' : 'Drag to spin or tap a dish'}
      <svg width="72" height="41" viewBox="0 0 72 41" aria-hidden="true">
        <path d="M2 32Q46 43 65 5M54 10L66 4L68 17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    </div>
  </div>
}

export function Tags() {
  const tags = [[Leaf,'100% veg'], [CookingPot,'Homestyle'], [Droplet,'Low oil'], [ShieldCheck,'No soda/colours']]
  return <div className="tags flex items-center flex-wrap">
    {tags.map(([Icon, label]) => <span className="inline-flex items-center gap-1" key={label}><Icon size={14} />{label}</span>)}
  </div>
}
function MealDetails({ day }) {
  const info = kitchen.mealDetails[day.day] || {}
  const items = day.dishes.map(id => day[id])
  const metrics = [['kcal', 'kcal'], ['protein', 'g protein'], ['carbs', 'g carbs'], ['fat', 'g fat']]
  const portions = items.filter(d => d.nutrition?.portion)
  return <details className="meal-details">
    <summary className="flex items-center gap-2"><Scale size={16}/>Portions, nutrition & allergens</summary>
    <div>
      <b>{day.day}’s standard thali</b>
      {metrics.every(([key]) => info[key] != null) &&
        <p>{metrics.map(([key, unit]) => info[key] + ' ' + unit).join(' · ')}</p>}
      {portions.length > 0 && <dl>{portions.map(d =>
        <div key={d.name} className="flex justify-between gap-2">
          <dt>{sentenceCase(d.name)}</dt><dd>{d.nutrition.portion}</dd>
        </div>
      )}</dl>}
      <p>{info.allergens ? 'Allergens include ' + info.allergens + '.' :
        'Our kitchen handles wheat, milk, peanuts, sesame and cashews. Check the full recipe with the kitchen before ordering if you have an allergy.'}</p>
      {(portions.length < items.length || metrics.some(([key]) => info[key] == null) || !info.allergens) &&
        <p className="todo">TODO · Confirm {day.day}’s portions, nutrition and allergens with the kitchen.</p>}
    </div>
  </details>
}

function DishPanel({ item, selected }) {
  const { portion, kcal, protein } = item.nutrition || {}
  const [tab, setTab] = useState(0)
  const tabs = useRef([])
  const switchTab = (e, index) => {
    if (!['ArrowLeft', 'ArrowRight','Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - index
    setTab(next)
    tabs.current[next].focus()
  }
  return <section className="dish-panel" id="dish-panel" aria-label="Dish details">
    <div className="tabs grid grid-cols-2" role="tablist" aria-label="Dish information">
      {[[CookingPot, 'About this dish'], [Truck, 'Delivery & service']].map(([Icon, label], i) =>
        <button type="button" key={i} role="tab" aria-selected={i === tab} aria-controls="detail" id={'tab-' + i}
          ref={el => { tabs.current[i] = el }} onClick={() => setTab(i)} tabIndex={i === tab ? 0 : -1}
          onKeyDown={e => switchTab(e, i)} className="flex items-center justify-center gap-2">
          <Icon size={18} />{label}
        </button>)}
    </div>
    <div id="detail" role="tabpanel" aria-labelledby={'tab-' + tab} tabIndex={0} aria-live="polite" aria-atomic="true">
      <div className="panel-content" key={item.name + tab}>
        <div className="flex items-center gap-4">
          <div className="mini-food shrink-0">
            <Serving item={item}/>
          </div>
          <div>
            <h2>{sentenceCase(item.name)}</h2>
            {portion && kcal != null && protein != null ? (
              <div className="nutrition flex flex-wrap items-center">
                <span><Scale />{portion}</span>
                <span><Flame />~{kcal} kcal</span>
                <span><Wheat />{protein} g protein</span>
              </div>
            ) : <p className="dish-caption">{item.art === 'meal' ? money(kitchen.price) + ' per thali' : 'Part of the ' + money(kitchen.price) + ' thali'}</p>}
          </div>
        </div>
        {tab === 0 ? <>
          <p>{item.note}</p>
          <p className="ingredients"><b>Key ingredients</b> {item.ingredients}</p>
          <Tags />
        </> : <>
          <h3 className="service-title flex items-center gap-2"><CircleCheck size={18} />{item.service[0]}</h3>
          <p>{item.service[1]}</p>
          <a className="inline-flex items-center gap-2" href={selected === 'bonus' ? '#price' : '#delivery'}>
            <Truck size={16}/>{selected === 'bonus' ? 'See how we keep it affordable' : 'See delivery timings'}</a>
        </>}
      </div>
    </div>
  </section>
}

const labels = {
  drumstick: 'Sambar', tomato: 'Rasam', beans: 'Poriyal', kurma: 'Kurma', spinach: 'Pappu',
  pepper: 'Rasam', cabbage: 'Palya', aloo: 'Aloo', bisi: 'Bisi bele', raita: 'Raita', okra: 'Bhindi',
  mor: 'Kuzhambu', garlic: 'Rasam', beet: 'Poriyal', tiffin: 'Sambar', banana: 'Roast', peas: 'Kurma',
  mixed: 'Sambar', jeera: 'Rasam', ivy: 'Kovakkai', rajma: 'Rajma', mysore: 'Sambar',
  potato: 'Podimas', rich: 'Veg gravy', kesari: 'Kesari', payasam: 'Payasam', pickle: 'Pickle', rice: 'Rice',
}
const shortLabel = item => labels[item.art] || sentenceCase(item.short)

function DailyPlate({ day }) {
  const [active, select] = useState('main')
  const { events, spin } = useSpin(day, select)
  return <>
    <Plate events={events} day={day} selected={active} choose={spin} />
    <div className="day-menu" aria-label={day.day + ' meal'} role="group">
      <ul className="course-list">
        {day.dishes.map(id => {
          const item = day[id]
          return <li key={id}>
            <button type="button" aria-label={sentenceCase(item.name)} aria-pressed={active === id}
              aria-controls="dish-panel" onClick={() => spin(id)}>
              <Food art={item.art}/>
              <span>{shortLabel(item)}</span>
            </button>
          </li>
        })}
      </ul>
    </div>
    <DishPanel item={day[active]} selected={active} />
    <MealDetails day={day} />
  </>
}

export function Explore({ index, onDay }) {
  const day = menu[index]
  return <section id="menu" className="hero menu-hero">
    <div className="wrap hero-layout">
      <div className="intro">
        <div className="eyebrow flex items-center gap-3">
          <span className="veg-mark" />100% veg <i /> {money(kitchen.price)} per meal
          {index === menuIndex() && <><i/>Today</>}
        </div>
        <h1>{day.day}’s <em>{day.special?.toLowerCase() || 'thali'}</em></h1>
        <div className="days flex items-center" role="group" aria-label="Choose a day of the week">
          {menu.map(({day, special}, i) => <button type="button" key={day} aria-label={day + (special ? ' ' + special : '')}
            aria-pressed={i === index} onClick={() => onDay(i)}>{day.slice(0, 3)}{special && <i />}</button>)}
        </div>
      </div>
      <DailyPlate key={day.day} day={day}/>
    </div>
  </section>
}


const stories = {
  main: ['In our', 'kitchen.', 'We cook a fresh batch for lunch and another for dinner.'],
  broth: ['Packed', 'separately.', 'Each bowl gets its own sealed cup.'],
  veg: ['Fresh from', 'the market.', 'We shop for the day’s vegetable dish each morning.'],
  rice: ['Hot from', 'the steamer.', 'We pack the rice just before dispatch.'],
  chapatis: ['Straight off', 'the tawa.', 'Prefer more rice? Swap both chapatis for an extra helping.'],
  gravy: ['A side of', 'gravy.', 'The gravy comes with both meal options.'],
  curd: ['Cool on', 'the side.', 'We pack it away from the hot dishes.'],
  crisp: ['Keep the', 'crunch.', 'A dry pouch keeps the steam out.'],
  pickle: ['A little', 'tang.', 'We pack the pickle separately.'],
  scoop: ['Two kinds', 'of rice.', 'The special scoop comes alongside plain Sona Masoori.'],
  bonus: ['A sweet', 'finish.', 'The sweet is included in your thali.'],
}

function storyFor(day, id) {
  if (!id) return null
  if (day[id].art === 'meal') {
    return ['Our pricing', 'One daily', 'menu.', 'We cook in batches and deliver within one community. Each thali costs ' + money(kitchen.price) + '. The preview shows a separate example delivery fee.']
  }
  const [line1, line2, service] = stories[id]
  return [sentenceCase(day[id].name), line1, line2, day[id].note + ' ' + service]
}

export function HomeHero({ day }) {
  const [selected, choose] = useState(null)
  const { spin, events } = useSpin(day, choose)
  const chapters = day.spots
  const page = chapters.indexOf(selected)
  const next = direction => spin(chapters[(page + direction + chapters.length) % chapters.length], direction)
  const story = storyFor(day, selected)
  return <section className="hero home-hero" id="home">
    <div className="hero-layout wrap">
      <div className="home-text" id="dish-panel" aria-live="polite" aria-atomic="true">
        <div className="home-copy" key={selected || 'start'}>
          <div className="eyebrow flex items-center gap-3">
            {story ? <><span>{String(page + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span><i/>{story[0]}</> : <><span className="veg-mark"/>100% veg<i/>South Indian</>}
          </div>
          {story ? <h1>{story[1]}<br/><em>{story[2]}</em></h1> :
          <h1>Homestyle<br/>meals at <em className="amount">{money(kitchen.price)}
            <svg className="swash" viewBox="0 0 160 24" aria-hidden="true">
              <path d="M2 19Q60 -3 157 9Q84 5 12 23L33 14L2 19Z" fill="currentColor"/>
            </svg>
          </em></h1>}
          <p className="lede">{story ? story[3] :
            'Tezar Eats is bringing fresh South Indian thalis to ' + kitchen.community + ' for lunch and dinner.'}</p>
        </div>
        <div className="home-actions flex items-center">
          <button className="cta spin-button" onClick={() => next(1)}><RotateCw size={20}/>{story ? 'Spin again' : 'Spin the thali'}</button>
          <a className="text-button" href="#menu">View menu<ArrowUpRight size={19}/></a>
        </div>
        {story && <div className="story-steps flex items-center">
          <button className="icon-button" aria-label="Previous story" onClick={() => next(-1)}><ChevronLeft size={18}/></button>
          <button className="icon-button" aria-label="Next story" onClick={() => next(1)}><ChevronRight size={18}/></button>
          <button className="text-button" onClick={() => spin(null)}><ArrowLeft size={15}/>Back to intro</button>
        </div>}
      </div>
      <Plate day={day} selected={selected} events={events} choose={spin} home/>
    </div>
  </section>
}
