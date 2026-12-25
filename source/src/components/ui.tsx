import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon } from './Icons'

/* ---------------------------------------------------------------- Reveal */

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-in')
      return
    }
    // Only hide reveal elements when we know the observer can show them again.
    document.documentElement.classList.add('js-reveal')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ------------------------------------------------------- Section heading */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'light',
  action,
  align = 'split',
}: {
  eyebrow: string
  title: string
  lead?: string
  tone?: 'light' | 'dark'
  action?: { label: string; to: string }
  align?: 'split' | 'center'
}) {
  const isDark = tone === 'dark'
  return (
    <div
      className={
        align === 'split'
          ? 'flex flex-col gap-6 md:flex-row md:items-end md:justify-between'
          : 'mx-auto max-w-2xl text-center'
      }
    >
      <Reveal>
        <span className={`eyebrow ${isDark ? 'text-accent-bright' : 'text-accent'}`}>{eyebrow}</span>
        <h2
          className={`mt-4 text-h2 font-medium ${
            isDark ? 'text-white' : 'text-ink'
          } ${align === 'center' ? '' : 'max-w-3xl'}`}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={`mt-5 max-w-2xl text-base leading-relaxed ${
              isDark ? 'text-gray-soft' : 'text-gray-body'
            } ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {lead}
          </p>
        )}
      </Reveal>
      {action && (
        <Reveal delay={80}>
          <Link
            to={action.to}
            className={`group inline-flex shrink-0 items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] transition-colors ${
              isDark ? 'text-white hover:text-accent-bright' : 'text-ink hover:text-accent'
            }`}
          >
            {action.label}
            <Icon
              name="arrow-right"
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ Misc */

export function Hairline({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <div
      className={`h-px w-full ${tone === 'dark' ? 'hairline-dark' : 'hairline-light'} ${className}`}
    />
  )
}

export function ServiceIcon({
  name,
  size = 30,
  className = '',
}: {
  name: Parameters<typeof Icon>[0]['name']
  size?: number
  className?: string
}) {
  return <Icon name={name} size={size} className={className} />
}

export function CheckList({
  items,
  tone = 'dark',
}: {
  items: string[]
  tone?: 'light' | 'dark'
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              tone === 'dark' ? 'bg-accent text-white' : 'bg-ink text-white'
            }`}
          >
            <Icon name="check" size={12} strokeWidth={2.5} />
          </span>
          <span
            className={`text-sm leading-relaxed ${
              tone === 'dark' ? 'text-gray-soft' : 'text-gray-body'
            }`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}
