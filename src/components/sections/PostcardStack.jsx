import { useRef, useState } from 'react'
import Photo from '@/components/ui/Photo'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'

/*
  Where each slot of the stack sits; slot 0 is the card on top.
  x and y are a percentage of the card's size, z in pixels, r in degrees.
*/
const slots = [
  { x: 8, y: 10, z: 30, r: 4 },
  { x: -12, y: -4, z: -20, r: -3 },
  { x: 26, y: -12, z: -70, r: 7 },
  { x: -30, y: 8, z: -120, r: -9 },
]
const slotOf = (pos) => slots[Math.min(pos, slots.length - 1)]

/**
 * A stack of postcards from around the island, held in 3D.
 * Click, tap or press Enter and the top card is tossed to the back of the
 * stack; on touch screens it can also be swiped away in either direction.
 * On desktop the stack leans toward the pointer.
 *
 * - `cards`: [{ src, label, note, tint }]
 */
export default function PostcardStack({ cards, className = '' }) {
  const root = useRef(null)
  const stage = useRef(null)
  const cardEls = useRef([])
  const busy = useRef(false)
  const drag = useRef(null)
  const lastDrag = useRef(null)
  // order[0] is the index of the card on top
  const [order, setOrder] = useState(() => cards.map((_, i) => i))
  const orderRef = useRef(order)

  const place = (ord, duration = 0) => {
    ord.forEach((cardIndex, pos) => {
      const s = slotOf(pos)
      gsap.to(cardEls.current[cardIndex], {
        xPercent: s.x,
        yPercent: s.y,
        z: s.z,
        rotateZ: s.r,
        x: 0,
        zIndex: cards.length - pos,
        duration,
        ease: 'expo.out',
      })
    })
  }

  useGSAP(
    () => {
      // Initial positions, then deal the cards on, bottom card first
      const els = cardEls.current
      order.forEach((cardIndex, pos) => {
        const p = slotOf(pos)
        gsap.set(els[cardIndex], { xPercent: p.x, yPercent: p.y, z: p.z, rotateZ: p.r, zIndex: cards.length - pos })
      })
      if (prefersReducedMotion()) return
      gsap.fromTo(
        [...order].reverse().map((i) => els[i]),
        { y: 260, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.3, ease: 'expo.out', stagger: 0.14, delay: 0.5 },
      )

      // Lean toward the pointer (mouse only)
      if (!window.matchMedia('(pointer: fine)').matches) return
      gsap.set(stage.current, { rotateY: -16, rotateX: 8 })
      const toX = gsap.quickTo(stage.current, 'rotateY', { duration: 0.8, ease: 'power3.out' })
      const toY = gsap.quickTo(stage.current, 'rotateX', { duration: 0.8, ease: 'power3.out' })
      const onMove = (e) => {
        toX(-16 + (e.clientX / window.innerWidth - 0.5) * 14)
        toY(8 - (e.clientY / window.innerHeight - 0.5) * 10)
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => window.removeEventListener('pointermove', onMove)
    },
    // the stack is placed once; after that `next` moves the cards itself
    { scope: root },
  )

  // Toss the top card off to one side, then slide it in at the back
  function next(dir = 1) {
    if (busy.current) return
    busy.current = true
    const ord = orderRef.current
    const top = cardEls.current[ord[0]]
    const nextOrder = [...ord.slice(1), ord[0]]
    orderRef.current = nextOrder
    setOrder(nextOrder)
    const reduce = prefersReducedMotion()
    gsap.killTweensOf(cardEls.current)
    gsap.set(cardEls.current, { y: 0, autoAlpha: 1 })
    gsap.to(top, {
      x: 0,
      xPercent: dir * 125,
      yPercent: -6,
      rotateZ: dir * 16,
      duration: reduce ? 0 : 0.32,
      ease: 'power2.in',
      onComplete: () => place(nextOrder, reduce ? 0 : 0.7),
    })
    // Unlock on a timer, so the stack can never get stuck
    setTimeout(() => (busy.current = false), reduce ? 0 : 600)
  }

  // Swipe: the top card follows the finger, and goes if it travels far enough
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' || busy.current) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startX: e.clientX, dx: 0 }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    d.dx = e.clientX - d.startX
    gsap.set(cardEls.current[orderRef.current[0]], { x: d.dx, rotateZ: slotOf(0).r + d.dx * 0.06 })
  }
  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    lastDrag.current = d
    if (Math.abs(d.dx) > 60) next(Math.sign(d.dx))
    else if (Math.abs(d.dx) > 6) place(orderRef.current, 0.4)
  }

  // A tap, click, Enter or Space shows the next card; a swipe has already moved one
  const onClick = () => {
    const d = lastDrag.current
    lastDrag.current = null
    if (d && Math.abs(d.dx) > 6) return
    next(1)
  }

  const top = cards[order[0]]

  return (
    <div ref={root} className={`[perspective:1400px] ${className}`}>
      <button
        type="button"
        onClick={onClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label={`Postcard from ${top.label}. Show the next postcard`}
        className="block w-full cursor-pointer touch-pan-y rounded-[1.25rem] focus-visible:outline-offset-8"
      >
        <span ref={stage} className="relative block aspect-[4/5] w-full [transform-style:preserve-3d] [transform:rotateY(-16deg)_rotateX(8deg)]">
          {cards.map((c, i) => (
            <span
              key={c.src}
              ref={(el) => (cardEls.current[i] = el)}
              aria-hidden="true"
              className="absolute inset-0 block rounded-[1.25rem] bg-paper p-2 pb-10 text-left shadow-[0_50px_90px_-30px_rgb(10_8_4/0.7)] select-none will-change-transform"
            >
              <Photo src={c.src} alt="" tint={c.tint} ratio="4 / 4.6" sizes="(min-width: 1024px) 18rem, 62vw" className="pointer-events-none overflow-hidden rounded-[0.8rem]" />
              <span className="absolute right-4 bottom-3 left-4 flex items-center justify-between font-sans text-[0.85rem] font-semibold text-ink">
                {c.label}
                <span className="font-serif font-normal text-ink-soft italic">{c.note}</span>
              </span>
            </span>
          ))}
        </span>
      </button>
      <p aria-hidden="true" className="mt-8 text-center font-sans text-[0.85rem] text-paper/70">
        <span className="pointer-coarse:hidden">Click the postcards</span>
        <span className="hidden pointer-coarse:inline">Swipe the postcards</span>
      </p>
    </div>
  )
}
