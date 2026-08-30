"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Our Story", href: "#story" },
  { label: "Products", href: "#products" },
  { label: "Distributors", href: "#distributors" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#1d3c6a] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="text-[#f59e0b] font-extrabold text-2xl tracking-tight">
              OKIN
            </span>
            <span className="text-white font-semibold text-lg hidden sm:inline">
              Biscuits
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#7baed4] hover:text-[#f59e0b] transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#distributors"
              className="ml-4 px-4 py-2 bg-[#881337] text-white rounded-full text-sm font-semibold hover:bg-[#a01a44] transition-colors"
            >
              Become a Distributor
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1d3c6a] border-t border-[#2a4f8a] px-4 pb-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-[#7baed4] hover:text-[#f59e0b] transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#distributors"
            onClick={() => setOpen(false)}
            className="mt-2 block text-center px-4 py-2 bg-[#881337] text-white rounded-full text-sm font-semibold hover:bg-[#a01a44] transition-colors"
          >
            Become a Distributor
          </a>
        </div>
      )}
    </nav>
  );
}
