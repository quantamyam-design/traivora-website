import { Link } from 'react-router'
import { Icon } from './Icons'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-highway.webp"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/82" />
        <div className="scrim-b absolute inset-0" />
      </div>

      <div className="shell py-32">
        <p className="eyebrow text-accent-bright">404 · Route not found</p>
        <h1 className="mt-6 text-[clamp(2.2rem,6vw,4rem)] font-normal uppercase leading-[1.1] text-white">
          This route doesn't exist.
        </h1>
        <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-gray-soft">
          The page you were looking for may have moved. Let's get you back on the road.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/" className="btn btn--primary">
            Back to Home
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link to="/services" className="btn btn--ghost">
            View Services
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Contact the Desk
          </Link>
        </div>
      </div>
    </section>
  )
}
