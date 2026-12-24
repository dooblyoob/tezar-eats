import { useLayoutEffect, useRef } from 'react'

const wrap = deg => ((deg + 180) % 360 + 360) % 360 - 180
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const rotation = angle => 'rotate(' + angle + 'deg)'
const angleAt = (e, g) => Math.atan2(e.clientY - g.cy, e.clientX - g.cx) * 180 / Math.PI

// Use the actual dish positions so optional sides and special rice have their own stops.
function stops(plate) {
  const center = plate.clientWidth / 2
  return Array.from(plate.querySelectorAll('.dish'), button => {
    const id = button.dataset.dish
    const angle = Math.atan2(button.offsetTop - center, button.offsetLeft - center)
    return { id, angle: id === 'rice' ? 0 : wrap(-90 - angle * 180 / Math.PI) }
  })
}

export default function useSpin(day, onChoose) {
  const plate = useRef(null)
  const wheel = useRef(null)
  const drag = useRef(null)
  const suppress = useRef(false)

  useLayoutEffect(() => {
    const el = plate.current
    const parts = [el.querySelector('.rotor'), ...el.querySelectorAll('.upright')]
    const state = { parts, angle: 0, animations: [] }
    wheel.current = state
    el.classList.remove('dragging', 'spinning')
    for (const part of parts) part.style.transform = rotation(0)
    return () => {
      drag.current = null
      suppress.current = false
      for (const a of state.animations) a.cancel()
    }
  }, [day])

  function paint(angle) {
    const state = wheel.current
    state.angle = angle
    state.parts.forEach((part, i) => { part.style.transform = rotation(i ? -angle : angle) })
  }

  // Read the interpolated position once when interrupted, never on each frame.
  function stop() {
    const state = wheel.current
    if (!state.animations.length) return
    const progress = state.animations[0].effect.getComputedTiming().progress ?? 1
    paint(state.from + (state.to - state.from) * progress)
    for (const a of state.animations) a.cancel()
    state.animations = []
    plate.current.classList.remove('spinning')
  }

  function coast(delta, duration) {
    const state = wheel.current
    const from = state.angle
    const to = from + delta
    paint(wrap(to))
    if (reduced() || Math.abs(delta) < .1) return
    state.from = from
    state.to = to
    plate.current.classList.add('spinning')
    // Let the compositor turn the plate and keep the controls upright together.
    state.animations = state.parts.map((part, i) => {
      const sign = i ? -1 : 1
      return part.animate(
        [{ transform: rotation(sign * from) }, { transform: rotation(sign * to) }],
        { duration, easing: 'cubic-bezier(.33, 1, .68, 1)' },
      )
    })
    state.animations[0].onfinish = e => {
      if (state.animations[0] !== e.target) return
      state.animations = []
      plate.current?.classList.remove('spinning')
    }
  }

  function spin(id, direction = 0) {
    stop()
    const target = stops(plate.current).find(item => item.id === id)?.angle ?? 0
    const delta = wrap(target - wheel.current.angle)
    coast(delta - direction * 360, direction ? 990 : 490)
    onChoose(id)
  }

  function down(e) {
    if (e.button !== 0 || !e.isPrimary) return
    stop()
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
    if (!g.moving) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 5) return
      plate.current.classList.add('dragging')
      g.moving = true
      suppress.current = true
    }
    const angle = angleAt(e, g)
    const delta = g.center ? (g.x - e.clientX) * .85 : wrap(angle - g.last)
    g.v = g.v * .6 + .4 * delta / Math.max(8, e.timeStamp - g.time)
    g.last = angle
    g.x = e.clientX
    g.time = e.timeStamp
    paint(wheel.current.angle + delta)
  }
  function up(e) {
    const g = drag.current
    if (!g || g.id !== e.pointerId) return
    plate.current.classList.remove('dragging')
    drag.current = null
    if (!g.moving || e.type === 'pointercancel') return
    const drift = e.timeStamp - g.time > 100 || reduced() ? 0 : Math.max(-320, Math.min(320, g.v * 180))
    const predicted = wheel.current.angle + drift
    const distance = spot => Math.abs(wrap(spot.angle - predicted))
    const nearest = stops(plate.current).reduce((a, b) => distance(a) <= distance(b) ? a : b)
    coast(drift + wrap(nearest.angle - predicted), 330 + Math.min(300, Math.abs(drift) * 1.5))
    onChoose(nearest.id)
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
