import React, { useState, useRef, useEffect } from 'react'
import { ClipboardList, ShoppingBag, MapPin, Minus, Plus, X, Copy, ArrowRight, MessageCircle, Sun, Moon, Users } from 'lucide-react'
import Brand from './Brand.jsx'
import { kitchen, menu, money, preferences, kitchenDate, menuIndex, nextDate, destination, quote, thaliItems, extras } from './menuData.js'

const contact = kitchen.whatsapp.replace(/\D/g, '')
const modes = [{ label: 'Regular order' }, { label: 'Bulk request' }]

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
  const [mode, setMode] = useState(initial)
  const bulk = mode === 'bulk'
  const [date, setDate] = useState(() => nextDate(index))
  const [slot, setSlot] = useState(0)
  const [preference, setPreference] = useState(0)
  const [quantity, setQuantity] = useState('1')
  const [location, setLocation] = useState('flat')
  const [tower, setTower] = useState('')
  const [flat, setFlat] = useState('')
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  const [copied, setCopied] = useState('')

  const outside = location === 'outside'
  const address = destination({ location, tower, flat }, bulk)
  const bill = quote(quantity, !contact)
  const day = menu[menuIndex(date)] || menu[index]
  const meal = thaliItems(day, preference === 1).map(item => item.name).join(' · ')
  const time = kitchen.hours[slot]
  const deliveryDate = date && new Date(date + 'T00:00:00Z').toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  const label = bulk ? 'Bulk request' : time.label + ' order'
  const summary = bill && [
    kitchen.name + ' · ' + label,
    day.day + ', ' + deliveryDate + ' · ' + time.label + ' ' + time.time,
    address,
    preferences[preference],
    meal,
    'With ' + extras(day),
    note.trim() && 'Kitchen note · ' + note.trim(),
    money(kitchen.price) + ' × ' + bill.count + ' = ' + money(bill.food),
    contact ? 'Please confirm delivery charges.' : 'Delivery (demo) · ' + money(bill.delivery),
    !contact && 'Demo total · ' + money(bill.total),
    bulk && 'Subject to kitchen approval. No payment due now.',
  ].filter(Boolean).join('\n')

  function changeMode(i) {
    setMode(i ? 'bulk' : 'regular')
    if (!i && location === 'clubhouse') setLocation('flat')
  }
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
    if (!address && location === 'flat') {
      const input = event.currentTarget.elements.namedItem('flat')
      input.setCustomValidity('Enter a valid flat number.')
      input.reportValidity()
      return
    }
    if (!address || !bill || !date || date < kitchenDate()) return
    setCopied('')
    setDone(true)
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied('Copied')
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
      <span className="success"><ClipboardList size={34}/></span>
      <h2 id="order-title" tabIndex={-1}>{bulk ? 'Your bulk request' : 'Your order summary'}</h2>
      <p>{contact ? 'Send your request on WhatsApp to discuss it with the kitchen.' :
        'Preview only. Nothing has been sent and no payment has been taken.'}</p>
      <div className="summary">{summary}</div>
      {contact && <a className="cta w-full" href={'https://wa.me/' + contact + '?text=' + encodeURIComponent(summary)}
        target="_blank" rel="noreferrer"><MessageCircle />Continue on WhatsApp</a>}
      <button className={contact ? 'text-button' : 'cta w-full'} onClick={copy}><Copy size={17}/>{bulk ? 'Copy request' : 'Copy order'}</button>
      <div role="status">{copied}</div>
      <div className="flex justify-center gap-6"><button className="text-button" onClick={() => setDone(false)}>Edit details</button>
      <button className="text-button" onClick={close}>Done</button></div>
    </div> : <form onSubmit={submit} autoComplete="off">
      <h2 id="order-title" tabIndex={-1}>{bulk ? 'Plan a group meal' : 'Build your order'}</h2>
      <p className="preview-note">{contact ? 'Review your request before sending it to the kitchen.' :
        'Preview only. You can copy your details here. The kitchen isn’t taking orders yet.'}</p>
      <ToggleGroup legend="Order type" values={modes} icons={[ShoppingBag, Users]} value={bulk ? 1 : 0} onChange={changeMode}/>
      <label className="control">Delivery address
        <span className="relative block">
          <MapPin className="pin-field" size={17}/>
          <select ref={area} name="destination" value={location} onChange={e => setLocation(e.target.value)} required>
            <option value="flat">{kitchen.community} · Flat</option>
            {bulk && <option value="clubhouse">{kitchen.community} · Clubhouse</option>}
            <option value="outside">Outside {kitchen.community}</option>
          </select>
        </span>
      </label>
      {outside ? <div className="outside">
        <div role="status">
          <h3>Sorry, we don’t deliver here yet.</h3>
          <p>We’re starting with {kitchen.community}. You can still browse every day’s thali.</p>
        </div>
        <button className="cta" type="button" onClick={() => {setLocation('flat'); area.current.focus()}}>Change address</button>
        <a href="#menu" className="text-button" onClick={close}>Back to the menu <ArrowRight size={16}/></a>
      </div> : <>
        {location === 'flat' && <div className="grid grid-cols-2 gap-3">
          <label className="control">Tower number
            <input name="tower" value={tower} inputMode="numeric" pattern="[1-9][0-9]*" required
              title="Enter the tower number" onChange={e => setTower(e.target.value)} />
          </label>
          <label className="control">Flat number
            <input name="flat" value={flat} required
              onChange={e => {e.target.setCustomValidity(''); setFlat(e.target.value)}} />
          </label>
        </div>}
        <label className="control">Delivery date
          <input name="date" type="date" required min={kitchenDate()} value={date} onChange={e => setDate(e.target.value)}/>
        </label>
        {kitchen.hours.length === 1 ?
          <p className="zone-help">Planned {time.label.toLowerCase()} delivery · {time.time}</p> :
          <ToggleGroup legend="Delivery slot" values={kitchen.hours} icons={[Sun,Moon]} value={slot} onChange={setSlot} />}
        <ToggleGroup legend="Meal preference" values={preferences.map(label => ({label}))} value={preference} onChange={setPreference}/>
        {preference === 1 && <small className="block mt-2">Extra rice replaces both chapatis. The side gravy is included.</small>}
        {date && <div className="order-contents" aria-live="polite">
          <b>{day.day}’s thali</b>
          <p>{meal}</p>
          <p>With {extras(day)}</p>
        </div>}
        <div className="quantity flex items-center justify-between">
          <label htmlFor="quantity">Number of thalis</label>
          <div className="flex items-center">
            <button type="button" aria-label="Decrease quantity" disabled={Number(quantity) <= 1}
              onClick={() => setQuantity(String(Number(quantity) - 1))}><Minus size={17}/></button>
            <input id="quantity" inputMode="numeric" type="number" min="1" step="1" required value={quantity}
              onChange={e => setQuantity(e.target.value)}/>
            <button type="button" aria-label="Increase quantity"
              onClick={() => setQuantity(String((bill?.count || 0) + 1))}><Plus size={17}/></button>
          </div>
        </div>
        <label className="control">Note for the kitchen (optional)
          <textarea rows={2} maxLength={500} name="note" value={note} onChange={e => setNote(e.target.value)}/>
        </label>
        <div className="bill" aria-live="polite">
          {bill ? <>
            <div className="flex justify-between"><span>{money(kitchen.price)} × {bill.count} {bill.count === 1 ? 'thali' : 'thalis'}</span>{money(bill.food)}</div>
            <div className="flex justify-between"><span>Packing</span>Included</div>
            {contact ? <small>Confirm delivery charges with the kitchen.</small> : <>
              <div className="flex justify-between"><span>Delivery (demo)</span>{money(bill.delivery)}</div>
              <small>One example fee per delivery, shared by all the thalis in this order.</small>
            </>}
            <strong className="flex justify-between"><span>{contact ? 'Food subtotal' : 'Demo total'}</span>{money(bill.total)}</strong>
          </> : <p>Enter a whole number of thalis, starting at one.</p>}
        </div>
        {bulk && <p className="approval-note">The kitchen confirms the quantity, time and total by phone or WhatsApp. You pay only after approval.</p>}
        <button className="cta w-full" type="submit" disabled={!bill}>
          {bulk ? 'Review bulk request' : 'Review order'} <ArrowRight size={17}/>
        </button>
      </>}
    </form>}
  </dialog>
}
