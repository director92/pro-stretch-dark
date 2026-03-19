'use client';

import { useState } from 'react';

const hours = [
  { days: 'Monday – Friday', time: '6:00 AM – 8:00 PM' },
  { days: 'Saturday', time: '8:00 AM – 5:00 PM' },
  { days: 'Sunday', time: '9:00 AM – 4:00 PM' },
];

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
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Reach Out
          </p>
          <h1
            className="text-4xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Get in Touch
          </h1>
          <p className="text-warm-gray text-lg max-w-xl mx-auto">
            Questions about classes, private sessions, or anything else? We'd love to
            hear from you. We typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-2xl shadow-sm border border-cream-dark p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-sage flex items-center justify-center text-white text-2xl mx-auto mb-5 shadow-md">
                  ✓
                </div>
                <h2
                  className="text-2xl text-charcoal mb-3"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  Message Sent!
                </h2>
                <p className="text-warm-gray mb-2">
                  Thank you, <strong className="text-charcoal">{form.name}</strong>!
                </p>
                <p className="text-warm-gray mb-8">
                  We'll get back to you at <strong className="text-charcoal">{form.email}</strong> within
                  one business day.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="text-sm text-sage hover:text-sage-dark font-medium transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-sm border border-cream-dark p-8"
              >
                <h2
                  className="text-xl text-charcoal mb-6"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  Send us a message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1.5">
                      Name <span className="text-rose">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Smith"
                      className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-charcoal placeholder-gray-300 focus:outline-none transition-colors text-sm ${
                        errors.name ? 'border-rose' : 'border-cream-dark focus:border-sage'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1.5">
                      Email <span className="text-rose">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@example.com"
                      className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-charcoal placeholder-gray-300 focus:outline-none transition-colors text-sm ${
                        errors.email ? 'border-rose' : 'border-cream-dark focus:border-sage'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose">{errors.email}</p>}
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-charcoal mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Class inquiry, scheduling question, etc."
                    className="w-full px-4 py-3 rounded-xl border-2 border-cream-dark bg-white text-charcoal placeholder-gray-300 focus:outline-none focus:border-sage transition-colors text-sm"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-charcoal mb-1.5">
                    Message <span className="text-rose">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="Tell us what's on your mind..."
                    className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-charcoal placeholder-gray-300 focus:outline-none transition-colors text-sm resize-none ${
                      errors.message ? 'border-rose' : 'border-cream-dark focus:border-sage'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="w-full bg-sage text-white py-3.5 rounded-xl font-medium hover:bg-sage-dark transition-colors shadow-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Location */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark">
              <h3
                className="text-lg text-charcoal mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Studio Location
              </h3>
              <div className="space-y-2 text-sm text-warm-gray">
                <p className="font-medium text-charcoal">Luminary Studio</p>
                <p>123 Wellness Way, Suite 200</p>
                <p>San Francisco, CA 94105</p>
                <div className="pt-3 border-t border-cream-dark">
                  <a
                    href="tel:+14155550192"
                    className="block text-sage hover:text-sage-dark transition-colors mb-1"
                  >
                    (415) 555-0192
                  </a>
                  <a
                    href="mailto:hello@luminarystudio.com"
                    className="block text-sage hover:text-sage-dark transition-colors"
                  >
                    hello@luminarystudio.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark">
              <h3
                className="text-lg text-charcoal mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Studio Hours
              </h3>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-sm">
                    <span className="text-warm-gray">{h.days}</span>
                    <span className="font-medium text-charcoal">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark">
              <h3
                className="text-lg text-charcoal mb-4"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Follow Us
              </h3>
              <div className="flex gap-3">
                {[
                  { name: 'Instagram', handle: '@luminarystudio' },
                  { name: 'Facebook', handle: 'Luminary Studio' },
                ].map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    className="flex-1 py-3 rounded-xl border border-cream-dark text-center text-xs font-medium text-warm-gray hover:border-sage hover:text-sage transition-colors"
                  >
                    <p className="font-semibold">{s.name}</p>
                    <p className="opacity-70">{s.handle}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick link */}
            <div className="bg-sage rounded-2xl p-6 text-white">
              <h3
                className="text-lg mb-2"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Ready to book?
              </h3>
              <p className="text-sage-light text-sm mb-4">
                Skip the back-and-forth and reserve your session online right now.
              </p>
              <a
                href="/book"
                className="inline-flex items-center justify-center w-full bg-white text-sage py-2.5 rounded-xl text-sm font-medium hover:bg-cream transition-colors"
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
