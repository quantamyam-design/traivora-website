import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Icon, Logo, type IconName } from './Icons'
import { navLinks, brand, services } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()

  const overlayRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const dropWrapRef = useRef<HTMLDivElement>(null)
  const dropBtnRef = useRef<HTMLButtonElement>(null)
  const dropMenuRef = useRef<HTMLDivElement>(null)
  const focusFirstOnOpen = useRef(false)

  // A closed drawer must be inert, not just visually hidden: `aria-hidden`
  // alone leaves focusable links inside a hidden subtree (WCAG 4.1.2 / axe
  // `aria-hidden-focus`). `inert` removes it from the tab order too.
  useLayoutEffect(() => {
    const el = overlayRef.current
    if (!el) return
    if (open) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setDropOpen(false)
    setMobileServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!dropOpen) return
    if (focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false
      const first = dropMenuRef.current?.querySelector<HTMLElement>('a[href]')
      first?.focus()
    }
    const onDocClick = (e: MouseEvent) => {
      if (dropWrapRef.current && !dropWrapRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropOpen(false)
        dropBtnRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [dropOpen])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !overlayRef.current) return
      const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      openerRef.current?.focus()
    }
  }, [open])

  const isServicesActive = location.pathname.startsWith('/services')

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled || dropOpen
            ? 'border-b border-white/10 bg-ink/95 backdrop-blur-md'
            : 'border-b border-transparent bg-ink/40 backdrop-blur-sm'
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="TRAIVORA home">
            <Logo size={40} className="shrink-0" />
            <span className="hidden font-display text-lg font-medium tracking-[0.18em] text-white sm:block">
              TRAIVORA
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-2 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`
              }
            >
              Home
            </NavLink>

            <div ref={dropWrapRef} className="relative">
              <button
                ref={dropBtnRef}
                type="button"
                aria-expanded={dropOpen}
                aria-controls="services-menu"
                aria-haspopup="true"
                onClick={() => setDropOpen((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    focusFirstOnOpen.current = true
                    setDropOpen(true)
                  }
                }}
                className={`flex items-center gap-1.5 py-2 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                  isServicesActive || dropOpen ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                Services
                <Icon
                  name="chevron-down"
                  size={14}
                  className={`transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {(isServicesActive || dropOpen) && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-accent-bright" />
              )}

              {dropOpen && (
                <div
                  ref={dropMenuRef}
                  id="services-menu"
                  className="absolute left-0 top-full w-[640px] pt-3"
                >
                  <div className="rounded-sharp border border-white/12 bg-ink-800 p-4 shadow-2xl">
                    <div className="grid grid-cols-2 gap-1">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services#${s.slug}`}
                          onClick={() => setDropOpen(false)}
                          className="flex items-start gap-3 rounded-sharp p-3 transition-colors duration-150 hover:bg-white/[0.06]"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sharp bg-ink-700 text-accent-bright">
                            <Icon name={s.icon as IconName} size={18} />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-white">
                              {s.title}
                            </span>
                            <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-gray-soft">
                              {s.short}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      to="/services"
                      onClick={() => setDropOpen(false)}
                      className="mt-2 flex items-center justify-between border-t border-white/10 px-3 pt-3 text-xs font-bold uppercase tracking-[0.08em] text-accent-bright transition-colors hover:text-white"
                    >
                      View full service catalogue
                      <Icon name="arrow-right" size={15} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative py-2 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative py-2 text-[0.8125rem] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${brand.phoneHref}`}
              className="hidden items-center gap-2 text-[0.8125rem] font-semibold text-white/85 transition-colors hover:text-white xl:inline-flex"
            >
              <Icon name="phone" size={15} className="text-accent-bright" />
              <span className="data-code">{brand.phone}</span>
            </a>
            <Link to="/contact" className="btn btn--dark hidden sm:inline-flex">
              Book a Ride
            </Link>
            <button
              ref={openerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white lg:hidden"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] overflow-y-auto bg-ink transition-opacity duration-250 ease-out lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <span className="font-display text-lg font-medium tracking-[0.18em] text-white">TRAIVORA</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white"
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav className="shell mt-6 flex flex-col" aria-label="Mobile">
          {navLinks.map((link) =>
            link.to === '/services' ? (
              <div key={link.to} className="border-b border-white/10">
                <div className="flex items-center justify-between py-4">
                  <Link
                    to={link.to}
                    className="font-display text-2xl font-medium uppercase tracking-[0.03em] text-white"
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-list"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-bright"
                  >
                    {mobileServicesOpen ? 'Hide' : 'Explore'}
                    <Icon
                      name="chevron-down"
                      size={15}
                      className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <ul id="mobile-services-list" className="space-y-1 pb-5">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services#${s.slug}`}
                          className="flex min-h-11 items-center gap-3 py-2 text-sm text-gray-soft"
                        >
                          <Icon name={s.icon as IconName} size={16} className="text-accent-bright" />
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className="border-b border-white/10 py-4 font-display text-2xl font-medium uppercase tracking-[0.03em] text-white"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="shell mt-8 flex flex-col gap-3 pb-12">
          <Link to="/contact" className="btn btn--dark w-full">
            Book a Ride
          </Link>
          <a href={`tel:${brand.phoneHref}`} className="btn btn--ghost w-full">
            <Icon name="phone" size={16} />
            <span className="data-code">{brand.phone}</span>
          </a>
          <div className="mt-6 text-xs text-gray-soft">
            <p className="font-mono uppercase tracking-[0.14em] text-accent-bright">{brand.tagline}</p>
            <p className="mt-2">{brand.address}</p>
          </div>
        </div>
      </div>
    </>
  )
}
