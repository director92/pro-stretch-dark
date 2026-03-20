import Link from 'next/link';
import { services } from '@/data/services';
import { instructors } from '@/data/instructors';
import { schedule } from '@/data/schedule';

const categoryLabels: Record<string, string> = {
  pilates: 'Pilates',
  'belly-dancing': 'Belly Dancing',
  stretching: 'Stretching',
  massage: 'Massage',
};

const categoryColors: Record<string, string> = {
  pilates: '#C17B5C',
  'belly-dancing': '#9E6B7A',
  stretching: '#8a6050',
  massage: '#B8945A',
};

export default function Home() {
  const featuredServices = services.slice(0, 4);
  const featuredInstructors = instructors.slice(0, 4);
  const weeklyHighlights = schedule.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: '#150e06' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #c9a35d 0%, transparent 50%), radial-gradient(circle at 80% 20%, #a8833a 0%, transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <p
              className="text-sm font-semibold uppercase tracking-[0.2em] mb-4"
              style={{ color: '#c9a35d' }}
            >
              Boutique Wellness Studio
            </p>
            <h1
              className="text-5xl md:text-7xl leading-tight mb-6"
              style={{
                fontFamily: 'var(--font-playfair), Georgia, serif',
                color: '#f5f0e8',
              }}
            >
              Move.{' '}
              <span style={{ color: '#c9a35d' }}>Breathe.</span>{' '}
              Transform.
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
              style={{ color: 'rgba(245,240,232,0.75)' }}
            >
              Discover a sanctuary where expert-led Pilates, Belly Dancing, guided
              Stretching, and healing Massage come together to elevate your
              wellbeing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
              >
                Book a Session
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center border-2 px-8 py-4 rounded-full text-base font-medium transition-all duration-200"
                style={{ borderColor: '#c9a35d', color: '#c9a35d' }}
              >
                View Schedule
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative element */}
        <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(135deg, transparent 40%, rgba(201,163,93,0.05) 40%)',
            }}
          />
        </div>
      </section>

      {/* Services overview */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="text-center mb-14">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            What We Offer
          </p>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              color: '#f5f0e8',
            }}
          >
            Classes &amp; Private Sessions
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl p-6 hover:shadow-md transition-shadow duration-200 flex flex-col"
              style={{
                backgroundColor: '#241608',
                border: '1px solid rgba(201,163,93,0.18)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: 'rgba(201,163,93,0.12)' }}
              >
                {service.icon}
              </div>
              <h3
                className="text-lg mb-2"
                style={{
                  fontFamily: 'var(--font-playfair), Georgia, serif',
                  color: '#f5f0e8',
                }}
              >
                {service.name}
              </h3>
              <p
                className="text-sm leading-relaxed flex-1 mb-4"
                style={{ color: 'rgba(245,240,232,0.65)' }}
              >
                {service.description.substring(0, 100)}...
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold" style={{ color: '#c9a35d' }}>
                  ${service.price}
                </span>
                <span className="text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
                  {service.duration} min
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-medium transition-colors"
            style={{ color: '#c9a35d' }}
          >
            View all services
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Weekly highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: '#c9a35d' }}
            >
              This Week
            </p>
            <h2
              className="text-3xl md:text-4xl"
              style={{
                fontFamily: 'var(--font-playfair), Georgia, serif',
                color: '#f5f0e8',
              }}
            >
              Upcoming Classes
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {weeklyHighlights.map((cls) => (
              <div
                key={cls.id}
                className="rounded-xl p-5"
                style={{
                  backgroundColor: '#241608',
                  borderLeft: `4px solid ${categoryColors[cls.category] ?? '#c9a35d'}`,
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: 'rgba(245,240,232,0.55)' }}
                    >
                      {cls.day} · {cls.time}
                    </p>
                    <h3
                      className="text-base"
                      style={{
                        fontFamily: 'var(--font-playfair), Georgia, serif',
                        color: '#f5f0e8',
                      }}
                    >
                      {cls.className}
                    </h3>
                  </div>
                  <span
                    className="text-xs px-2 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: categoryColors[cls.category] ?? '#c9a35d',
                      color: '#fff',
                    }}
                  >
                    {categoryLabels[cls.category]}
                  </span>
                </div>
                <p className="text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
                  with {cls.instructor} · {cls.duration} min
                </p>
                <p className="text-xs mt-2" style={{ color: 'rgba(245,240,232,0.55)' }}>
                  {cls.spotsLeft <= 3 ? (
                    <span style={{ color: '#e8d5a8', fontWeight: 500 }}>
                      {cls.spotsLeft} spots left
                    </span>
                  ) : (
                    <span>{cls.spotsLeft} spots available</span>
                  )}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/schedule"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-medium transition-colors"
              style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
            >
              Full Weekly Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* Instructors preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            Expert Guidance
          </p>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              color: '#f5f0e8',
            }}
          >
            Meet Your Instructors
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredInstructors.map((instructor) => (
            <div key={instructor.id} className="text-center group">
              <div
                className={`w-20 h-20 rounded-full ${instructor.colorClass} flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-md group-hover:scale-105 transition-transform duration-200`}
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {instructor.initials}
              </div>
              <h3
                className="text-lg mb-1"
                style={{
                  fontFamily: 'var(--font-playfair), Georgia, serif',
                  color: '#f5f0e8',
                }}
              >
                {instructor.name}
              </h3>
              <p className="text-sm font-medium mb-3" style={{ color: '#c9a35d' }}>
                {instructor.specialty}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.65)' }}>
                {instructor.bio.substring(0, 90)}...
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/instructors"
            className="inline-flex items-center gap-2 font-medium transition-colors"
            style={{ color: '#c9a35d' }}
          >
            Meet the full team
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#241608', borderTop: '1px solid rgba(201,163,93,0.15)', borderBottom: '1px solid rgba(201,163,93,0.15)' }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { value: '5+', label: 'Years in the community' },
            { value: '4', label: 'Expert instructors' },
            { value: '18+', label: 'Classes per week' },
            { value: '200+', label: 'Active members' },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{
                  fontFamily: 'var(--font-playfair), Georgia, serif',
                  color: '#c9a35d',
                }}
              >
                {stat.value}
              </p>
              <p
                className="text-sm uppercase tracking-wider"
                style={{ color: 'rgba(245,240,232,0.65)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: '#c9a35d' }}
          >
            Ready to begin?
          </p>
          <h2
            className="text-3xl md:text-5xl mb-6 leading-tight"
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              color: '#f5f0e8',
            }}
          >
            Your transformation starts with one session.
          </h2>
          <p className="text-lg mb-10" style={{ color: 'rgba(245,240,232,0.7)' }}>
            Whether you're new to wellness or deepening an existing practice, we have a
            class or private session perfectly suited to you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-medium transition-colors shadow-md"
              style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
            >
              Book Your First Session
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center border-2 px-8 py-4 rounded-full text-base font-medium transition-all duration-200"
              style={{ borderColor: 'rgba(201,163,93,0.5)', color: '#f5f0e8' }}
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
