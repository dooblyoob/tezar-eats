import React, { useState, useRef, useEffect } from 'react'
import { Check, ShoppingBag, MapPin, Minus, Plus, X, Sun, Moon, Copy, ArrowRight, MessageCircle } from 'lucide-react'
import { kitchen, menu, money, preferences, plans, bill, matchZone, validArea, thaliItems, extras } from './menuData.js'
import Brand from './Brand.jsx'

const contact = kitchen.whatsapp.replace(/\D/g, '')
function ToggleGroup({ legend, values, value, onChange, icons = [] }) {
  return <fieldset><legend>{legend}</legend>
    <div className="grid grid-cols-2 gap-3">
      {values.map((option, i) => {
        const Icon = icons[i]
        return <label key={option.label} className={'option ' + (value === i ? 'chosen' : '')}>
          <input className="sr-only" type="radio" name={legend} checked={value === i} onChange={() => onChange(i)} />
          <span className="flex items-center justify-center gap-2">{Icon && <Icon size={17} />}{option.label}</span>
          {option.time && <small>{option.time}</small>}
        </label>
      })}
    </div>
  </fieldset>
}

export default function Order({ initial, index, close }) {
  const dialog = useRef(null)
  const area = useRef(null)
  const [planIndex, setPlan] = useState(initial)
  const [start, setStart] = useState(index)
  const [slot, setSlot] = useState(0)
  const [preference, setPreference] = useState(0)
  const [qty, setQty] = useState(1)
  const [place, setPlace] = useState('')
  const [error, setError] = useState(false)
  const [done, setDone] = useState(false)
  const [copied, setCopied] = useState('')
  const zone = matchZone(place)
  const ready = contact && kitchen.zones.length > 0
  const plan = plans[planIndex]
  const { count, meals, delivery, drops, total } = bill(plan, qty, !ready)
  const deliveryLabel = 'Delivery (demo) · ' + money(kitchen.demoDeliveryFee) + ' × ' + drops
  const meal = thaliItems(menu[start], preference === 1).map(item => item.name).join(' · ')
  const time = kitchen.hours[slot]
  const summary = [
    kitchen.name + ' • ' + plan.name + ' × ' + qty,
    (plan.meals > 1 ? 'Starting ' : '') + menu[start].day + ' • ' + time.label + ' ' + time.time,
    preferences[preference],
    (plan.meals > 1 ? 'First meal · ' : '') + meal,
    'With ' + extras(menu[start]),
    zone?.join(' – ') || place.trim() + ' · coverage unconfirmed',
    money(kitchen.price) + ' × ' + count + ' = ' + money(meals),
    ready ? 'Please confirm the delivery charge.' : deliveryLabel + ' = ' + money(delivery),
    ready ? 'Food subtotal ' + money(meals) : 'Demo total ' + money(total),
  ].join('\n')
  useEffect(() => {
    const element = dialog.current
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    function onCancel(e) { e.preventDefault(); close() }
    element.addEventListener('cancel', onCancel)
    return () => {
      element.removeEventListener('cancel', onCancel)
      element.close()
      document.body.style.overflow = old
    }
  }, [])
  useEffect(() => {
    dialog.current.scrollTop = 0
    dialog.current.querySelector('h2').focus({ preventScroll: true })
  }, [done])
  function submit(event) {
    event.preventDefault()
    if (!validArea(place)) {
      setError(true)
      area.current.focus()
      return
    }
    setCopied('')
    setDone(true)
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied('Order copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(dialog.current.querySelector('.summary'))
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setCopied('Order selected. Copy the highlighted text.')
    }
  }
  return <dialog ref={dialog} className="drawer" aria-labelledby="order-title"
    onClick={e => { if (e.target === dialog.current && e.clientX < dialog.current.getBoundingClientRect().left) close() }}>
    <div className="drawer-top flex items-center justify-between">
      <Brand /><button type="button" className="icon-button" aria-label="Close order" onClick={close}><X /></button>
    </div>
    {done ? <div className="confirm text-center">
      <span className="success"><Check size={34}/></span>
      <h2 id="order-title" tabIndex={-1}>Your order summary</h2>
      <p>{ready ? 'Send your request on WhatsApp to confirm your address and delivery day with the kitchen.' :
        'This is a preview. No order was sent or payment taken.'}</p>
      <div className="summary">{summary}</div>
      {ready && <a className="cta w-full" href={'https://wa.me/' + contact + '?text=' + encodeURIComponent(summary)}
        target="_blank" rel="noreferrer"><MessageCircle />Continue on WhatsApp</a>}
      <button className={ready ? 'text-button' : 'cta w-full'} onClick={copy}><Copy size={17}/>Copy order</button>
      <div role="status">{copied}</div>
      <div className="flex justify-center gap-6"><button className="text-button" onClick={() => setDone(false)}>Edit order</button>
      <button className="text-button" onClick={close}>Done</button></div>
    </div> : <form onSubmit={submit} noValidate>
      <h2 id="order-title" tabIndex={-1}>Build your order</h2>
      <label className="control">Tiffin plan
        <select value={planIndex} onChange={e => setPlan(+e.target.value)}>
          {plans.map((p, i) => <option key={p.name} value={i}>{p.name} · {p.meals} {i ? 'meals' : 'meal'} · {money(p.meals * kitchen.price)}</option>)}
        </select>
      </label>
      <label className="control">{planIndex ? 'First delivery day' : 'Delivery day'}
        <select value={start} onChange={e => setStart(+e.target.value)}>
          {menu.map((d, i) => <option key={d.day} value={i}>{d.day}’s thali</option>)}
        </select>
      </label>
      <div className="order-contents" aria-live="polite">
        <b>{plan.meals > 1 ? 'First meal' : 'Your thali'}</b>
        <p>{meal}</p>
        <p>With {extras(menu[start])}</p>
      </div>
      <ToggleGroup legend="Delivery slot" values={kitchen.hours} icons={[Sun,Moon]} value={slot} onChange={setSlot} />
      <ToggleGroup legend="Meal preference" values={preferences.map(label => ({label}))} value={preference} onChange={setPreference}/>
      {preference === 1 && <small className="block mt-2">Extra rice replaces both chapatis. The side gravy is included.</small>}
      <div className="quantity flex items-center justify-between"><b>{planIndex ? 'Number of passes' : 'Quantity'}</b>
        <div className="flex items-center">
          <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty-1)}><Minus size={17}/></button>
          <output>{qty}</output>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty+1)}><Plus size={17}/></button>
        </div>
      </div>
      <label className="control">Delivery area or PIN code
        <span className="relative block">
          <MapPin className="pin-field" size={18} />
          <input ref={area} type="text" list="zones" placeholder={kitchen.zones.length ? 'e.g. ' + kitchen.zones[0].join(' or ') : 'Area name or 6-digit PIN'}
            value={place} aria-required="true" aria-invalid={error} aria-describedby="zone-message"
            onChange={e => {setError(false); setPlace(e.target.value)}}/>
          <datalist id="zones">{kitchen.zones.map(([name, pin]) => <option key={name} value={name + ' ' + pin}/>)}</datalist>
        </span>
      </label>
      <div id="zone-message" className={error ? 'error' : 'zone-help'} aria-live="polite">
        {!kitchen.zones.length ? (error ? 'Enter an area or a six-digit PIN code.' : 'TODO · Confirm service areas. Coverage has not been checked.') :
          zone ? 'Delivery available in ' + zone.join(' • ') :
          (error ? 'Choose a supported area or its PIN. ' : 'Serving ') + kitchen.zones.map(([name]) => name).join(', ')}
      </div>
      <div className="bill" aria-live="polite">
        <div className="flex justify-between"><span>{money(kitchen.price)} × {count} {count === 1 ? 'meal' : 'meals'}</span>{money(meals)}</div>
        <div className="flex justify-between"><span>Packing</span>Included</div>
        {ready ? <p>Confirm delivery charges with the kitchen.</p> : <>
          <div className="flex justify-between"><span>{deliveryLabel}</span>{money(delivery)}</div>
          <small>Example fee per delivery. Meals sent together share one fee.</small>
        </>}
        <strong className="flex justify-between"><span>{ready ? 'Food subtotal' : 'Demo total'}</span>{money(total)}</strong>
      </div>
      <button className="cta w-full" type="submit"><ShoppingBag size={18}/>Review order · {money(total)}<ArrowRight size={17}/></button>
      <small className="block text-center mt-3">{ready ? 'Confirm your order on WhatsApp.' : 'Preview only · No payment required'}</small>
    </form>}
  </dialog>
}
