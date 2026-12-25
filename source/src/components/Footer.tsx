import { Link } from 'react-router'
import { Icon, Logo } from './Icons'
import { brand, services } from '../data/site'

const company = [
  { label: 'About TRAIVORA', to: '/about' },
  { label: 'Our Vision & Mission', to: '/about' },
  { label: 'Coverage', to: '/#coverage' },
  { label: 'Contact', to: '/contact' },
]

const corporate = [
  { label: 'Corporate Solutions', to: '/services#corporate-transportation' },
  { label: 'Employee Transport', to: '/services#employee-transportation' },
  { label: 'Request a Proposal', to: '/contact' },
  { label: 'FAQ', to: '/services#faq' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black text-white">
      {/* Top brand band */}
      <div className="shell border-b border-white/10 py-14 lg:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Logo size={44} />
            <div>
              <p className="font-display text-lg tracking-[0.16em] text-white">TRAIVORA</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-accent-bright">
                {brand.tagline}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn--primary">
              Book a Ride
            </Link>
            <a href={`tel:${brand.phoneHref}`} className="btn btn--ghost">
              <Icon name="phone" size={16} />
              {brand.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <p className="eyebrow eyebrow--plain text-accent-bright">Travel &amp; Mobility</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-soft">
            A travel and mobility company based in Delhi NCR, delivering reliable, comfortable and
            professionally managed transportation for corporate clients, business travellers and
            individuals.
          </p>
          <div className="mt-6 space-y-2.5 text-sm">
            <a
              href={`tel:${brand.phoneHref}`}
              className="flex items-center gap-3 text-gray-soft transition-colors hover:text-white"
            >
              <Icon name="phone" size={15} className="text-accent-bright" />
              {brand.phone}
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="flex items-center gap-3 text-gray-soft transition-colors hover:text-white"
            >
              <Icon name="mail" size={15} className="text-accent-bright" />
              {brand.email}
            </a>
            <p className="flex items-start gap-3 text-gray-soft">
              <Icon name="pin" size={15} className="mt-0.5 shrink-0 text-accent-bright" />
              {brand.address}
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Company</p>
          <ul className="mt-5 space-y-3">
            {company.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm text-gray-soft transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services#${s.slug}`}
                  className="text-sm text-gray-soft transition-colors hover:text-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Corporate</p>
          <ul className="mt-5 space-y-3">
            {corporate.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm text-gray-soft transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-gray-soft/80">
            Corporate Desk
          </p>
          <a
            href={`mailto:${brand.corporateEmail}`}
            className="mt-2 block text-sm text-gray-soft transition-colors hover:text-white"
          >
            {brand.corporateEmail}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-gray-soft/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.legal}. All rights reserved.
          </p>
          <p className="flex gap-4">
            <a href="/privacy.html" className="transition-colors hover:text-white">Privacy</a>
            <a href="/terms.html" className="transition-colors hover:text-white">Terms</a>
            <a href="/cancellation.html" className="transition-colors hover:text-white">Cancellation</a>
          </p>
          <p className="uppercase tracking-[0.16em]">
            {brand.base} · {brand.promise}
          </p>
        </div>
      </div>
    </footer>
  )
}
