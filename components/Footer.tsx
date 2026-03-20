import Link from 'next/link';

const footerLinks = [
  { href: '/schedule', label: 'Schedule' },
  { href: '/services', label: 'Services' },
  { href: '/instructors', label: 'Instructors' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/book', label: 'Book a Session' },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#150e06' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
              >
                P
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
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(245,240,232,0.65)' }}>
              A boutique wellness studio dedicated to helping you move, breathe,
              and transform through mindful practice and expert guidance.
            </p>
            {/* Social placeholders */}
            <div className="flex gap-3 mt-6">
              {['Instagram', 'Facebook', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs transition-colors"
                  style={{
                    border: '1px solid rgba(201,163,93,0.3)',
                    color: 'rgba(245,240,232,0.55)',
                  }}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#f5f0e8' }}
            >
              Studio
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-yellow-400"
                    style={{ color: 'rgba(245,240,232,0.65)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#f5f0e8' }}
            >
              Contact
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
              <li>4865 Rue Jean-Talon O #224</li>
              <li>Montréal, QC H4P 1W7</li>
              <li className="pt-1">
                <a
                  href="tel:+14155550192"
                  className="transition-colors"
                  style={{ color: 'rgba(245,240,232,0.65)' }}
                >
                  (438) 828-1829
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@prostretchstudio.com"
                  className="transition-colors"
                  style={{ color: 'rgba(245,240,232,0.65)' }}
                >
                  hello@prostretchstudio.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p
                className="text-xs uppercase tracking-wider mb-1"
                style={{ color: 'rgba(245,240,232,0.45)' }}
              >
                Hours
              </p>
              <p className="text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
                Sun – Fri: 7:00 AM – 9:00 PM
              </p>
              <p className="text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
                Saturday: Closed
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2"
          style={{ borderTop: '1px solid rgba(201,163,93,0.15)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(245,240,232,0.4)' }}>
            © {new Date().getFullYear()} Pro Stretch Studio. All rights reserved.
          </p>
          <p className="text-xs italic" style={{ color: 'rgba(245,240,232,0.4)' }}>
            Move. Breathe. Transform.
          </p>
        </div>
      </div>
    </footer>
  );
}
