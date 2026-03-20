'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/services', label: 'Services' },
  { href: '/instructors', label: 'Instructors' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm shadow-sm"
      style={{
        backgroundColor: 'rgba(28,16,8,0.97)',
        borderBottom: '1px solid rgba(201,163,93,0.18)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold tracking-wider"
              style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
            >
              PS
            </div>
            <span
              className="text-xl tracking-wide"
              style={{
                fontFamily: 'var(--font-playfair), Georgia, serif',
                color: '#f5f0e8',
              }}
            >
              Pro Stretch Studio
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={
                  pathname === link.href
                    ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                    : { color: 'rgba(245,240,232,0.75)' }
                }
                onMouseEnter={(e) => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.color = '#c9a35d';
                  }
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.color = 'rgba(245,240,232,0.75)';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/book"
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 shadow-sm"
              style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
            >
              Book a Session
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg transition-colors"
            style={{ color: '#f5f0e8' }}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
              style={{ backgroundColor: '#f5f0e8' }}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
              style={{ backgroundColor: '#f5f0e8' }}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
              style={{ backgroundColor: '#f5f0e8' }}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="px-4 py-4 flex flex-col gap-1"
          style={{
            backgroundColor: '#1c1008',
            borderTop: '1px solid rgba(201,163,93,0.18)',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              style={
                pathname === link.href
                  ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                  : { color: 'rgba(245,240,232,0.75)' }
              }
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 rounded-xl text-sm font-medium text-center transition-colors"
            style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
          >
            Book a Session
          </Link>
        </nav>
      </div>
    </header>
  );
}
