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
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-sage flex items-center justify-center text-white text-xs font-bold">
                P
              </div>
              <span
                className="text-xl tracking-wide"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Pro Stretch Studio
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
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
                  className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-sage hover:text-sage transition-colors text-xs"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-4">
              Studio
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-sage-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>4865 Rue Jean-Talon O #224</li>
              <li>Montréal, QC H4P 1W7</li>
              <li className="pt-1">
                <a href="tel:+14155550192" className="hover:text-sage-light transition-colors">
                  (438) 828-1829
                </a>
              </li>
              <li>
                <a href="mailto:hello@prostretchstudio.com" className="hover:text-sage-light transition-colors">
                  hello@prostretchstudio.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Hours</p>
              <p className="text-sm text-gray-400">Sun – Fri: 7:00 AM – 9:00 PM</p>
              <p className="text-sm text-gray-400">Saturday: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            Â© {new Date().getFullYear()} Pro Stretch Studio. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 italic">Move. Breathe. Transform.</p>
        </div>
      </div>
    </footer>
  );
}





