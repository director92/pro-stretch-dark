'use client';

import { useState } from 'react';

const hours = [
  { days: 'Sunday – Friday', time: '7:00 AM – 9:00 PM' },
  { days: 'Saturday', time: 'Closed' },
];

const inputBase: React.CSSProperties = {
  backgroundColor: '#241608',
  borderColor: 'rgba(201,163,93,0.3)',
  color: '#f5f0e8',
};

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Please enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            Reach Out
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Get in Touch
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
            Questions about classes, private sessions, or anything else? We&apos;d love to
            hear from you. We typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                className="rounded-2xl p-10 text-center"
                style={{
                  backgroundColor: '#241608',
                  border: '1px solid rgba(201,163,93,0.18)',
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-5 shadow-md"
                  style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
                >
                  ✓
                </div>
                <h2
                  className="text-2xl mb-3"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  Message Sent!
                </h2>
                <p className="mb-2" style={{ color: 'rgba(245,240,232,0.7)' }}>
                  Thank you, <strong style={{ color: '#f5f0e8' }}>{form.name}</strong>!
                </p>
                <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
                  We&apos;ll get back to you at{' '}
                  <strong style={{ color: '#f5f0e8' }}>{form.email}</strong> within one
                  business day.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="text-sm font-medium transition-colors"
                  style={{ color: '#c9a35d' }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-8"
                style={{
                  backgroundColor: '#241608',
                  border: '1px solid rgba(201,163,93,0.18)',
                }}
              >
                <h2
                  className="text-xl mb-6"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  Send us a message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: 'rgba(245,240,232,0.85)' }}
                    >
                      Name <span style={{ color: '#e8d5a8' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
                      style={
                        errors.name
                          ? { ...inputBase, borderColor: 'rgba(220,38,38,0.6)' }
                          : inputBase
                      }
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs" style={{ color: '#fca5a5' }}>
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: 'rgba(245,240,232,0.85)' }}
                    >
                      Email <span style={{ color: '#e8d5a8' }}>*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
                      style={
                        errors.email
                          ? { ...inputBase, borderColor: 'rgba(220,38,38,0.6)' }
                          : inputBase
                      }
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs" style={{ color: '#fca5a5' }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mb-4">
                  <label
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: 'rgba(245,240,232,0.85)' }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Class inquiry, scheduling question, etc."
                    className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors"
                    style={inputBase}
                  />
                </div>
                <div className="mb-6">
                  <label
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: 'rgba(245,240,232,0.85)' }}
                  >
                    Message <span style={{ color: '#e8d5a8' }}>*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="Tell us what's on your mind..."
                    className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-colors resize-none"
                    style={
                      errors.message
                        ? { ...inputBase, borderColor: 'rgba(220,38,38,0.6)' }
                        : inputBase
                    }
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs" style={{ color: '#fca5a5' }}>
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-medium transition-colors shadow-sm"
                  style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Location */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: '#241608',
                border: '1px solid rgba(201,163,93,0.18)',
              }}
            >
              <h3
                className="text-lg mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
              >
                Studio Location
              </h3>
              <div className="space-y-2 text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
                <p className="font-medium" style={{ color: '#f5f0e8' }}>
                  Pro Stretch Studio
                </p>
                <p>4865 Rue Jean-Talon O #224</p>
                <p>Montréal, QC H4P 1W7</p>
                <div
                  className="pt-3"
                  style={{ borderTop: '1px solid rgba(201,163,93,0.15)' }}
                >
                  <a
                    href="tel:+14388281829"
                    className="block mb-1 transition-colors"
                    style={{ color: '#c9a35d' }}
                  >
                    (438) 828-1829
                  </a>
                  <a
                    href="mailto:hello@prostretch.mtl.com"
                    className="block transition-colors"
                    style={{ color: '#c9a35d' }}
                  >
                    hello@prostretch.mtl.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: '#241608',
                border: '1px solid rgba(201,163,93,0.18)',
              }}
            >
              <h3
                className="text-lg mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
              >
                Studio Hours
              </h3>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-sm">
                    <span style={{ color: 'rgba(245,240,232,0.65)' }}>{h.days}</span>
                    <span className="font-medium" style={{ color: '#f5f0e8' }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: '#241608',
                border: '1px solid rgba(201,163,93,0.18)',
              }}
            >
              <h3
                className="text-lg mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
              >
                Follow Us
              </h3>
              <div className="flex gap-3">
                {[
                  { name: 'Instagram', handle: '@prostretch.mtl' },
                  { name: 'Facebook', handle: 'Pro Stretch Studio' },
                ].map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    className="flex-1 py-3 rounded-xl text-center text-xs font-medium transition-colors"
                    style={{
                      border: '1px solid rgba(201,163,93,0.2)',
                      color: 'rgba(245,240,232,0.65)',
                    }}
                  >
                    <p className="font-semibold">{s.name}</p>
                    <p className="opacity-70">{s.handle}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick link */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: '#241608',
                border: '1px solid rgba(201,163,93,0.35)',
              }}
            >
              <h3
                className="text-lg mb-2"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
              >
                Ready to book?
              </h3>
              <p className="text-sm mb-4" style={{ color: 'rgba(245,240,232,0.65)' }}>
                Skip the back-and-forth and reserve your session online right now.
              </p>
              <a
                href="/book"
                className="inline-flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
              >
                Book Online →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
