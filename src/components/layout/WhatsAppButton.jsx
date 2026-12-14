import { useEffect, useState } from 'react'
import Icon from '@/components/ui/Icon'
import { whatsappLink } from '@/lib/whatsapp'

/*
  Floating WhatsApp link. Hidden on the first screen, and again when the
  plan section or footer is on screen, since both already offer WhatsApp.
  (Checked on scroll rather than with observers, because pages load lazily
  and those sections may not exist yet when the route changes.)
*/
const onScreen = (el) => {
  if (!el) return false
  const r = el.getBoundingClientRect()
  return r.top < window.innerHeight && r.bottom > 0
}

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const pastHero = window.scrollY > window.innerHeight * 0.8
      const covered = onScreen(document.getElementById('plan')) || onScreen(document.querySelector('footer'))
      setShow(pastHero && !covered)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <a
      href={whatsappLink("Hi Soul Travel! I'm thinking about a trip to Sri Lanka.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#1f7a4d] py-3 pr-5 pl-4 text-paper shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] transition-[opacity,translate,background-color] duration-500 ease-[var(--ease-out-soft)] hover:bg-[#186640] sm:right-6 sm:bottom-6 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon name="whatsapp-logo" className="size-6" />
      <span className="text-[0.95rem] font-medium">WhatsApp us</span>
    </a>
  )
}
