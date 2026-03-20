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

const categoryColors: Record<string, { bg: string; text: string }> = {
  pilates: { bg: '#C17B5C', text: 'white' },
  'belly-dancing': { bg: '#9E6B7A', text: 'white' },
  stretching: { bg: '#8a6050', text: 'white' },
  massage: { bg: '#B8945A', text: 'white' },
};

const categoryBorderColor: Record<string, string> = {
  pilates: '#C17B5C',
  'belly-dancing': '#9E6B7A',
  stretching: '#8a6050',
  massage: '#B8945A',
};

function ClassCard({ cls }: { cls: ScheduleClass }) {
  const colors = categoryColors[cls.category] ?? categoryColors.pilates;
  const borderColor = categoryBorderColor[cls.category] ?? '#c9a35d';
  return (
    <div
      className="rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
      style={{
        backgroundColor: '#241608',
        borderLeft: `4px solid ${borderColor}`,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-xs font-semibold" style={{ color: 'rgba(245,240,232,0.55)' }}>
          {cls.time}
        </p>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
          style={{ backgroundColor: colors.bg, color: colors.text }}
        >
          {categoryLabels[cls.category] ?? cls.category}
        </span>
      </div>
      <h3
        className="text-sm font-semibold mb-1"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
      >
        {cls.className}
      </h3>
      <p className="text-xs mb-1" style={{ color: 'rgba(245,240,232,0.65)' }}>
        with {cls.instructor}
      </p>
      <p className="text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
        {cls.duration} min
      </p>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs">
          {cls.spotsLeft <= 3 ? (
            <span style={{ color: '#e8d5a8', fontWeight: 500 }}>
              {cls.spotsLeft} spots left
            </span>
          ) : (
            <span style={{ color: 'rgba(245,240,232,0.55)' }}>
              {cls.spotsLeft} spots open
            </span>
          )}
        </p>
        <Link
          href={`/book?service=${cls.serviceId}`}
          className="text-xs font-medium transition-colors"
          style={{ color: '#c9a35d' }}
        >
          Book →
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
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            Weekly Schedule
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Class Schedule
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
            All classes are weekly recurring. Reserve your spot in advance — popular
            sessions fill up fast.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section
        className="sticky top-16 z-40 shadow-sm"
        style={{
          backgroundColor: '#1c1008',
          borderBottom: '1px solid rgba(201,163,93,0.18)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                activeCategory === cat
                  ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                  : {
                      backgroundColor: 'rgba(201,163,93,0.08)',
                      color: 'rgba(245,240,232,0.65)',
                      border: '1px solid rgba(201,163,93,0.15)',
                    }
              }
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
                <div
                  className="text-center mb-4 pb-3"
                  style={{ borderBottom: '1px solid rgba(201,163,93,0.18)' }}
                >
                  <p
                    className="font-semibold"
                    style={{
                      fontFamily: 'var(--font-playfair), Georgia, serif',
                      color: '#f5f0e8',
                    }}
                  >
                    {day}
                  </p>
                </div>
                <div className="space-y-3">
                  {byDay(day).length === 0 ? (
                    <p
                      className="text-xs text-center py-4"
                      style={{ color: 'rgba(245,240,232,0.3)' }}
                    >
                      —
                    </p>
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
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={
                  activeDay === day
                    ? { backgroundColor: '#c9a35d', color: '#0d0804' }
                    : {
                        backgroundColor: 'rgba(201,163,93,0.08)',
                        color: 'rgba(245,240,232,0.65)',
                        border: '1px solid rgba(201,163,93,0.15)',
                      }
                }
              >
                {day.substring(0, 3)}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {byDay(activeDay).length === 0 ? (
              <div
                className="text-center py-16"
                style={{ color: 'rgba(245,240,232,0.55)' }}
              >
                <p className="text-4xl mb-3" style={{ color: '#c9a35d' }}>◇</p>
                <p>No classes scheduled for {activeDay}</p>
              </div>
            ) : (
              byDay(activeDay).map((cls) => <ClassCard key={cls.id} cls={cls} />)
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8 text-center"
        style={{ backgroundColor: '#150e06' }}
      >
        <h2
          className="text-2xl md:text-3xl mb-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
        >
          Want a personalized session?
        </h2>
        <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
          Book a private 1-on-1 session with one of our expert instructors.
        </p>
        <Link
          href="/book"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-colors shadow-md"
          style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
        >
          Book a Private Session
        </Link>
      </section>
    </div>
  );
}
