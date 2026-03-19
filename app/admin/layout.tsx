'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '⊞' },
  { href: '/admin/bookings', label: 'Bookings', icon: '✓' },
  { href: '/admin/schedule', label: 'Schedule', icon: '◷' },
  { href: '/admin/instructors', label: 'Instructors', icon: '◉' },
];

function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  return (
    <aside className="w-56 bg-white border-r border-gray-200 flex flex-col flex-shrink-0">
      <div className="px-5 py-5 border-b border-gray-200">
        <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray mb-0.5">
          Pro Stretch Studio
        </p>
        <p className="text-sm font-medium text-charcoal">Admin Panel</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sage text-white'
                  : 'text-warm-gray hover:bg-gray-100 hover:text-charcoal'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-warm-gray hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <span className="text-base">⏻</span>
          Log Out
        </button>
      </div>
    </aside>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return (
      <div className="fixed inset-0 z-50 bg-cream overflow-auto">
        {children}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex bg-gray-100 overflow-hidden">
      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <h1 className="text-base font-semibold text-charcoal">
            Pro Stretch Studio Admin
          </h1>
          <a
            href="/"
            className="text-xs text-warm-gray hover:text-sage transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            View site →
          </a>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
