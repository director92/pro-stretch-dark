'use client';

import { useState } from 'react';
import Link from 'next/link';
import { schedule, days, ScheduleClass } from '@/data/schedule';

const categories = ['all', 'pilates', 'belly-dancing', 'stretching'] as const;

const categoryLabels: Record<string, string> = {
  all: 'All Classes',
  pilates: 'Pilates',
  'belly-dancing': 'Belly Dancing',
  stretching: 'Stretching',
};

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  pilates: { bg: '#C17B5C', text: 'white', border: '#C17B5C' },
  'belly-dancing': { bg: '#2B0010', text: 'white', border: '#2B0010' },
  stretching: { bg: '#9E6B7A', text: 'white', border: '#9E6B7A' },
  massage: { bg: '#B8945A', text: 'white', border: '#B8945A' },
};

const categoryBg: Record<string, string> = {
  pilates: '#f7ede6',
  'belly-dancing': '#f5e8ee',
  stretching: '#f2eaf0',
  massage: '#f7f0e6',
};

function ClassCard({ cls }: { cls: ScheduleClass }) {
  const colors = categoryColors[cls.category] ?? categoryColors.pilates;
  const bg = categoryBg[cls.category] ?? '#f9f9f9';
  return (
    <div
      className="rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
      style={{
        backgroundColor: bg,
        borderLeft: `4px solid ${colors.bg}`,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-xs font-semibold text-warm-gray">{cls.time}</p>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
          style={{ backgroundColor: colors.bg, color: colors.text }}
        >
          {categoryLabels[cls.category] ?? cls.category}
        </span>
      </div>
      <h3
        className="text-sm font-semibold text-charcoal mb-1"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {cls.className}
      </h3>
      <p className="text-xs text-warm-gray mb-1">with {cls.instructor}</p>
      <p className="text-xs text-warm-gray">{cls.duration} min</p>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs">
          {cls.spotsLeft <= 3 ? (
            <span className="text-rose font-medium">{cls.spotsLeft} spots left</span>
          ) : (
            <span className="text-warm-gray">{cls.spotsLeft} spots open</span>
          )}
        </p>
        <Link
          href={`/book?service=${cls.serviceId}`}
          className="text-xs font-medium text-sage hover:text-sage-dark transition-colors"
        >
          Book â†’
        </Link>
      </div>
    </div>
  );
}

export default function SchedulePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeDay, setActiveDay] = useState<string>('Monday');

  const filtered = schedule.filter(
    (c) => activeCategory === 'all' || c.category === activeCategory
  );

  const byDay = (day: string) => filtered.filter((c) => c.day === day);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Weekly Schedule
          </p>
          <h1
            className="text-4xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Class Schedule
          </h1>
          <p className="text-warm-gray text-lg max-w-xl mx-auto">
            All classes are weekly recurring. Reserve your spot in advance â€” popular
            sessions fill up fast.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-16 z-40 bg-cream border-b border-cream-dark shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-sage text-white shadow-sm'
                  : 'bg-cream-dark text-warm-gray hover:text-charcoal hover:bg-white'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Desktop: 7-column grid */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-7 gap-4">
            {days.map((day) => (
              <div key={day}>
                <div className="text-center mb-4 pb-3 border-b border-cream-dark">
                  <p
                    className="font-semibold text-charcoal"
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                  >
                    {day}
                  </p>
                </div>
                <div className="space-y-3">
                  {byDay(day).length === 0 ? (
                    <p className="text-xs text-center text-gray-300 py-4">â€”</p>
                  ) : (
                    byDay(day).map((cls) => <ClassCard key={cls.id} cls={cls} />)
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: day tabs */}
        <div className="lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeDay === day
                    ? 'bg-charcoal text-white'
                    : 'bg-cream-dark text-warm-gray hover:text-charcoal'
                }`}
              >
                {day.substring(0, 3)}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {byDay(activeDay).length === 0 ? (
              <div className="text-center py-16 text-warm-gray">
                <p className="text-4xl mb-3">â—‡</p>
                <p>No classes scheduled for {activeDay}</p>
              </div>
            ) : (
              byDay(activeDay).map((cls) => <ClassCard key={cls.id} cls={cls} />)
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-2xl md:text-3xl text-charcoal mb-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          Want a personalized session?
        </h2>
        <p className="text-warm-gray mb-8">
          Book a private 1-on-1 session with one of our expert instructors.
        </p>
        <Link
          href="/book"
          className="inline-flex items-center justify-center bg-sage text-white px-8 py-4 rounded-full font-medium hover:bg-sage-dark transition-colors shadow-md"
        >
          Book a Private Session
        </Link>
      </section>
    </div>
  );
}

