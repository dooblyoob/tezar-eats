import React, { useState, useRef } from 'react'
import { Check, Plus, CookingPot, Truck, Flame, Scale, Wheat, Leaf, ShieldCheck, CircleCheck, RotateCw, Droplet, ArrowUpRight, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import useSpin, { chapters } from './useSpin.js'
import { kitchen, money, menu, menuIndex, thaliItems } from './menuData.js'

const sheets = {
  classics: ['drumstick', 'tomato', 'beans', 'rice', 'chapati', 'appalam', 'curd', 'kurma', 'pickle'],
  rotation: ['spinach', 'cabbage', 'aloo', 'majjige', 'bisi', 'raita', 'okra', 'dal', 'mor', 'beet', 'chana', 'banana', 'peas', 'ivy', 'rajma', 'potato'],
  specials: ['lemon', 'puli', 'fryums', 'kesari', 'payasam', 'pepper', 'mixed', 'mysore', 'rich'],
  garnish: ['leaf', 'curry', 'chilli', 'herb'],
}
const texture = {}
for (const [key, foods] of Object.entries(sheets)) {
  const n = Math.sqrt(foods.length)
  foods.forEach((name, i) => {
    texture[name] = {
      backgroundImage: 'url(./food/' + key + '.webp)',
      backgroundSize: n * 100 + '%',
      backgroundPosition: (i % n) * 100 / (n - 1) + '% ' + Math.floor(i / n) * 100 / (n - 1) + '%',
    }
  })
}
texture.tiffin = { ...texture.mixed, filter: 'saturate(1.15) brightness(1.09)', rotate: '62deg' }
texture.garlic = { ...texture.tomato, filter: 'hue-rotate(13deg) brightness(.93)', rotate: '120deg' }
texture.jeera = { ...texture.pepper, filter: 'brightness(1.24)', rotate: '-54deg' }
export function Food({ art, className = '' }) {
  return <span aria-hidden="true" className={'texture art-' + art + ' ' + className} style={texture[art]} />
}

function sentenceCase(label) {
  return label.split(' ').map((word, i) =>
    !i || ['Sona','Masoori','Mysore'].includes(word) ? word : word.toLowerCase()
  ).join(' ')
}

const hot = ['main', 'broth', 'bread', 'rice']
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

function DishButton({ id, day, selected, choose, children, className = '', marker = true }) {
  const item = day[id]
  return <button type="button" className={`dish ${id} ${className}`} aria-label={sentenceCase(item.name)} aria-pressed={selected === id}
    aria-controls="dish-panel" onClick={() => choose(id)}>
    <span className="food-layer">{children}</span>
    {hot.includes(id) && item.art !== 'raita' && <Steam />}
    {marker && <span className="pin">{selected === id ? <Check /> : <Plus />}</span>}
    <span className="tip" aria-hidden="true">{sentenceCase(item.short)}</span>
  </button>
}
function Bowl({ art }) {
  return <span className="bowl"><Food art={art} /></span>
}

function Plate({ day, selected, choose, events, home }) {
  const common = { day, selected, choose }
  const coldBowl = day.sides.art !== 'appalam'
  return <div className="showcase">
    <div className="plate-wrap">
      <Food art="curry" className="curry-sprig" />
      <Food art="chilli" className="chilli-one" />
      <Food art="chilli" className="chilli-two" />
      <span className="spices" aria-hidden="true" />
      <div className="plate" {...events} role="group" aria-label={day.day + ' thali. Choose a dish for details.'}>
        <div className="rotor"><div className="steel"><div className="well"><Food art="leaf" /></div></div>
        <div key={day.day} className="dish-layout">
          {['main','broth','veg'].map(id => <DishButton key={id} {...common} id={id}>
            <Bowl art={day[id].art} />
          </DishButton>)}
          <DishButton {...common} id="rice">
            <Food art="rice" />{day.scoop && <Food art={day.scoop} className="scoop" />}
          </DishButton>
          <DishButton {...common} id="bread">
            <Food art="chapati" />
          </DishButton>
          <button type="button" className="extra gravy" tabIndex={-1} aria-label={day.bread.name + ' gravy'} onClick={() => choose('bread')}>
            <Bowl art={day.bread.art} />
          </button>
          <DishButton {...common} id="sides" className={coldBowl ? '' : 'only-crisp'}>
            {coldBowl ? <Bowl art={day.sides.art} /> : <Food art="appalam" />}
          </DishButton>
          {day.crisp && coldBowl && <button type="button" className="extra crisp" tabIndex={-1}
            aria-label={day.crisp} onClick={() => choose('sides')}><Food art={day.crisp} /></button>}
          {day.pickle && <button type="button" className={'extra pickle ' + day.pickle} tabIndex={-1}
            aria-label={day.pickle + ' pickle'} onClick={() => choose('sides')}><Food art="pickle" /></button>}
          {day.sweet ? <DishButton {...common} id="bonus" className="sweet"><Bowl art={day.sweet.art} /></DishButton>
            : <DishButton {...common} id="bonus" className="price-spot" marker={false}><PriceSeal /></DishButton>}
        </div></div>
      </div>
    </div>
    <div className="tap-note flex items-center justify-center gap-2">
      <RotateCw size={20} strokeWidth={1.8} aria-hidden="true" />{home ? 'Drag to spin, tap to discover' : 'Tap a dish to explore'}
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
  const items = [day.rice, day.main, day.broth, day.veg, day.bread, day.sides]
  if (day.sweet) items.push(day.bonus)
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
            {item.art === 'meal' ? <img src={kitchen.mark} alt="" /> :
              ['rice','appalam'].includes(item.art) ? <Food art={item.art} /> :
              <Bowl art={item.art} />}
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

export function Explore({ index, onDay }) {
  const [selected, select] = useState('main')
  const day = menu[index]
  const { events } = useSpin(select)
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
        <div className="day-menu" aria-label={day.day + ' meal'} role="group">
          <ul className="course-list">
            {thaliItems(day).map(({id, name, art}) => (
              <li key={id}>
                <button type="button" aria-pressed={selected === id} aria-controls="dish-panel" onClick={() => select(id)}>
                  <Food art={art}/>
                  <span>{sentenceCase(name)}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="included">
            <span>Also included</span>
            <button type="button" onClick={() => select('sides')} aria-controls="dish-panel">
              {sentenceCase(day.sides.name)}
            </button>
            {day.sweet && <button type="button" onClick={() => select('bonus')} aria-controls="dish-panel">
              {sentenceCase(day.sweet.name)}
            </button>}
          </div>
        </div>
        <MealDetails day={day} />
      </div>
      <Plate events={events} day={day} selected={selected} choose={select} />
      <DishPanel item={day[selected]} selected={selected} />
    </div>
  </section>
}


const stories = {
  main: ['Our kitchen', 'Spices ground', 'in-house.', 'We roast coriander seeds and chillies, then grind our own sambar podi. That familiar aroma starts in the kitchen long before lunch goes out.'],
  broth: ['Packaging', 'Rasam,', 'sealed tight.', 'Even a thin pepper rasam gets its own heat-sealed cup. We pack it upright, so the broth stays in the bowl and your chapatis stay dry.'],
  veg: ['The morning market', 'Fresh from', 'the market.', 'Our cooks plan one vegetable dish each day. We shop for that batch in the morning, which keeps the produce fresh and leaves less to waste.'],
  rice: ['Delivery', 'Hot from', 'the steamer.', 'We pack the rice just before dispatch. Your tower and flat number go on the label so the rider can bring your meal to your door at ' + kitchen.community + '.'],
  bread: ['Your choice', 'Rice with', 'chapatis?', 'Choose two soft tawa chapatis alongside your rice, or swap them for an extra helping of rice. You still get the side gravy at the same price.'],
  sides: ['The finishing touches', 'Keep the', 'crunch.', 'We seal the appalam in its own dry pouch, well away from the hot gravies. You get that satisfying snap when you break it.'],
  bonus: ['Our pricing', 'One thali.', 'Five dishes.', 'We cook one menu a day and deliver within one community. Each thali costs ' + money(kitchen.price) + '. The preview shows a separate example fee for delivery.'],
}

function storyFor(day, spot) {
  if (spot === 'main' && !day.main.name.includes('Sambar')) {
    return ['Our kitchen', 'One daily', 'menu.', 'Today we’re making ' + sentenceCase(day.main.name) + '. ' + day.main.note]
  }
  if (spot === 'broth' && day.broth.art === 'raita') {
    return ['Packaging', 'Cool on', 'the side.', 'We pack the boondi raita separately so the curd stays cool on the way to your door.']
  }
  if (spot === 'sides' && day.crisp !== 'appalam') {
    return ['The finishing touches', 'On the', 'side.', day.sides.note + ' We pack the curd separately from the hot food.']
  }
  if (spot === 'bonus' && day.sweet) {
    return ['The sweet', 'A sweet', 'finish.', day.sweet.note + ' ' + sentenceCase(day.sweet.name) + ' is part of ' + day.day + '’s ' + money(kitchen.price) + ' thali.']
  }
  return stories[spot]
}

export function HomeHero({ day }) {
  const [selected, choose] = useState(null)
  const { spin, events } = useSpin(choose)
  const page = chapters.indexOf(selected)
  const next = direction => spin(chapters[(page + direction + chapters.length) % chapters.length], direction)
  const story = storyFor(day, selected)
  return <section className="hero home-hero" id="home">
    <div className="hero-layout wrap">
      <div className="home-text" id="dish-panel" aria-live="polite" aria-atomic="true">
        <div className="home-copy" key={selected || 'start'}>
          <div className="eyebrow flex items-center gap-3">
            {story ? <><span>0{page+1} / 07</span><i/>{story[0]}</> : <><span className="veg-mark"/>100% veg<i/>South Indian</>}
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
      <Plate day={day} selected={selected} events={events} choose={id => spin(id)} home/>
    </div>
  </section>
}
