import { ArrowRight, Cookie, Menu } from 'lucide-react';

const navItems = ['Our Story', 'Products', 'Distributors', 'Community', 'Contact Us'];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-brand-blue/90 backdrop-blur-sm">
      <div className="brand-shell flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-royal/20 bg-brand-cream text-brand-red shadow-sm">
            <Cookie className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-royal/75">Okin</p>
            <p className="text-sm font-bold text-brand-royal">Biscuits</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-brand-royal/80 transition hover:text-brand-red"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-full border border-brand-royal/30 bg-white/10 px-4 py-2 text-sm font-semibold text-brand-royal transition hover:bg-white/20">
            Shop Now
          </button>
          <button className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-red/30 transition hover:bg-brand-crimson">
            Join Us <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button className="rounded-full border border-brand-royal/30 p-2 text-brand-royal md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
