import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Icon } from './Icons'
import { brand } from '../data/site'

/** Fixed bottom conversion bar on mobile, appears after the hero and hides near the footer. */
export default function MobileActionBar() {
  const [visible, setVisible] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const remaining = document.documentElement.scrollHeight - (y + window.innerHeight)
      setVisible(y > 550 && remaining > 260)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // The bar is off-screen but still rendered, so it needs `inert` while hidden
  // — otherwise its links stay focusable inside an `aria-hidden` subtree.
  useLayoutEffect(() => {
    const el = barRef.current
    if (!el) return
    if (visible) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [visible])

  return (
    <div
      ref={barRef}
      id="mobile-action-bar"
      data-no-print
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-ink/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="flex items-center gap-1.5 px-2.5 py-2.5">
        <a
          href={`tel:${brand.phoneHref}`}
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 text-[0.6875rem] font-semibold uppercase tracking-[0.04em] text-white"
        >
          <Icon name="phone" size={15} />
          Call
        </a>
        <a
          href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi TRAIVORA, I would like to enquire about a ride.')}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-11 flex-[1.25] items-center justify-center gap-1.5 rounded-full border border-white/25 text-[0.6875rem] font-semibold uppercase tracking-[0.04em] text-white"
        >
          <Icon name="chat" size={15} />
          WhatsApp
        </a>
        <Link to="/contact" className="btn btn--primary flex-[1.15] px-2 text-[0.6875rem] tracking-[0.04em]">
          Book a Ride
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>
    </div>
  )
}
