import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Menu } from 'lucide-react';

const navItems = [
  { label: 'Our Story', href: '/our-story' },
  { label: 'Products', href: '/products' },
  { label: 'Distributors', href: '/distributors' },
  { label: 'Community', href: '/community' },
  { label: 'Home', href: '/' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-brand-blue/90 backdrop-blur-sm">
      <div className="brand-shell flex items-center justify-between py-4">
        <Link href="/" className="relative block h-11 w-32 shrink-0" aria-label="Okin Biscuits home">
          <Image
            src="/images/okin-logo.jpg"
            alt="Okin Biscuits"
            fill
            priority
            sizes="128px"
            className="object-contain object-left"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-brand-royal/80 transition hover:text-brand-red"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/products"
            className="rounded-full border border-brand-royal/30 bg-white/10 px-4 py-2 text-sm font-semibold text-brand-royal transition hover:bg-white/20"
          >
            Shop Now
          </Link>
          <Link
            href="/distributors"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-red/30 transition hover:bg-brand-crimson"
          >
            Join Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button className="rounded-full border border-brand-royal/30 p-2 text-brand-royal md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
