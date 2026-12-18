import { useEffect, useRef, useCallback } from 'react'

// Rest angles put the selected katori near the left edge of the thali.
const stops = { main: 0, broth: -49, veg: -99, sides: -145, bonus: -181, rice: -230, bread: -277 }
export const chapters = ['main', 'broth', 'veg', 'sides', 'bonus', 'rice', 'bread']
const wrap = deg => ((deg + 180) % 360 + 360) % 360 - 180
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function nearestStop(angle) {
  return Object.keys(stops).reduce((a,b) =>
    Math.abs(wrap(angle - stops[a])) < Math.abs(wrap(angle - stops[b])) ? a : b)
}

export default function useSpin(onChoose) {
  const plate = useRef(null)
  const frame = useRef(0)
  const rotation = useRef(0)
  const drag = useRef(null)
  const suppress = useRef(false)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const paint = angle => {
    rotation.current = angle
    plate.current?.style.setProperty('--angle', angle + 'deg')
  }
  const coast = (end, duration) => {
    cancelAnimationFrame(frame.current)
    const start = rotation.current, time = performance.now()
    if (reduced()) { paint(wrap(end)); return }
    function render(now) {
      const t = Math.min(1, (now - time) / duration)
      paint(start + (end - start) * (1 - (1 - Math.max(t, 0)) ** 3))
      if (t < 1) frame.current = requestAnimationFrame(render)
      else paint(wrap(end))
    }
    frame.current = requestAnimationFrame(render)
  }
  const spin = useCallback((id, direction = 0) => {
    const a = rotation.current
    let delta = wrap((stops[id] ?? 0) - a)
    if (direction) {
      if (direction * delta > 0) delta -= direction * 360
      if (Math.abs(delta) < 160) delta -= direction * 360
    }
    coast(a + delta, direction ? 1150 : 560)
    onChoose(id)
  }, [onChoose])

  const angleAt = (e, g) => Math.atan2(e.clientY - g.cy, e.clientX - g.cx) * 180 / Math.PI
  function down(e) {
    if (e.button !== 0 || !e.isPrimary) return
    cancelAnimationFrame(frame.current)
    const box = plate.current.getBoundingClientRect()
    const g = {
      id: e.pointerId, cx: box.left + box.width / 2, cy: box.top + box.height / 2,
      x: e.clientX, y: e.clientY, time: e.timeStamp, v: 0, moving: false,
    }
    g.last = angleAt(e, g)
    g.center = Math.hypot(g.x - g.cx, g.y - g.cy) < box.width * .13
    suppress.current = false
    drag.current = g
    if (e.isTrusted) e.target.setPointerCapture(e.pointerId)
  }
  function move(e) {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    if (!g.moving && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 6) return
    plate.current.classList.add('dragging')
    g.moving = true
    suppress.current = true
    const angle = angleAt(e, g)
    const delta = g.center ? (g.x - e.clientX) * .7 : wrap(angle - g.last)
    g.v = g.v * .55 + .45 * delta / Math.max(8, e.timeStamp - g.time)
    g.last = angle
    g.x = e.clientX
    g.time = e.timeStamp
    paint(rotation.current + delta)
  }
  function up(e) {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    plate.current.classList.remove('dragging')
    drag.current = null
    if (!g.moving || e.type === 'pointercancel') return
    const velocity = (e.timeStamp - g.time > 100 || reduced()) ? 0 : Math.max(-2, Math.min(2, g.v))
    const predicted = rotation.current + velocity * 275
    const id = nearestStop(predicted)
    coast(predicted + wrap(stops[id] - predicted), 360 + Math.abs(velocity) * 450)
    onChoose(id)
  }
  const events = {
    ref: plate, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up,
    onLostPointerCapture: up, onClickCapture(e) {
      if (suppress.current && e.detail) {e.stopPropagation(); e.preventDefault()}
      suppress.current = false
    },
    onDragStart: e => e.preventDefault(),
    onKeyDown(e) {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
      e.preventDefault()
      const direction = e.key === 'ArrowLeft' ? -1 : 1
      const buttons = Array.from(plate.current.querySelectorAll('.dish'))
      const next = (buttons.indexOf(e.target) + direction + buttons.length) % buttons.length
      buttons[next].focus({preventScroll:true})
      buttons[next].click()
    },
  }
  return { events, spin }
}
