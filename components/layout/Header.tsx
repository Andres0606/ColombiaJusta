'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scale, Phone, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Nosotros', href: '/nosotros' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E4DD] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1B2A4A] text-[#C8A951]">
            <Scale className="h-6 w-6" />
          </div>

          <div>
            <p className="text-base font-bold leading-tight text-[#1B2A4A]">
              Colombia Justa
            </p>

            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C8A951]">
              Derechos Humanos
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#1B2A4A]'
                    : 'text-[#5A5A78] hover:text-[#1B2A4A]'
                }`}
              >
                {link.label}

                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 h-0.5 w-full bg-[#C8A951]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+573108825150"
            className="hidden items-center gap-2 rounded-lg bg-[#1B2A4A] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#2A3F6B] sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Consulta Gratis
          </a>

          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1B2A4A] md:hidden"
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="border-t border-[#E8E4DD] bg-white px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#1B2A4A] hover:bg-[#F8F6F1]"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="mt-2">
              <a
                href="tel:+573108825150"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#1B2A4A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                <Phone className="h-4 w-4" />
                Consulta Gratis
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}