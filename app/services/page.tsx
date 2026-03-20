import Link from 'next/link';
import { services } from '@/data/services';
import { instructors } from '@/data/instructors';

export default function ServicesPage() {
  const privateSessions = services.filter((s) => s.category === 'private' && s.id !== 'performances');
  const groupClasses = services.filter((s) => s.category === 'group');
  const danceClasses = services.filter((s) => s.category === 'dance' && s.id !== 'performances');
  const performances = services.find((s) => s.id === 'performances');

  const getInstructors = (ids: string[]) =>
    instructors.filter((i) => ids.includes(i.id));

  const ServiceCard = ({
    service,
    variant = 'sage',
    isPrivate = false,
  }: {
    service: typeof services[0];
    variant?: 'sage' | 'dance' | 'private';
    isPrivate?: boolean;
  }) => {
    const serviceInstructors = getInstructors(service.instructors);
    const priceColor = '#c9a35d';

    return (
      <div
        className="rounded-2xl p-7 hover:shadow-md transition-all duration-200 flex flex-col"
        style={{
          backgroundColor: '#241608',
          border: '1px solid rgba(201,163,93,0.18)',
        }}
      >
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: 'rgba(201,163,93,0.12)' }}
          >
            {service.icon}
          </div>
          <span
            className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ color: '#c9a35d', backgroundColor: 'rgba(201,163,93,0.12)' }}
          >
            {isPrivate ? 'Private' : 'Group'}
          </span>
        </div>
        <h3
          className="text-xl mb-3"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
        >
          {service.name}
        </h3>
        <p
          className="text-sm leading-relaxed flex-1 mb-6"
          style={{ color: 'rgba(245,240,232,0.65)' }}
        >
          {service.description}
        </p>
        <div
          className="pt-5 space-y-3"
          style={{ borderTop: '1px solid rgba(201,163,93,0.15)' }}
        >
          <div className="flex justify-between text-sm">
            <span style={{ color: 'rgba(245,240,232,0.65)' }}>Duration</span>
            <span className="font-medium" style={{ color: '#f5f0e8' }}>
              {service.duration} min
            </span>
          </div>
          {service.price > 0 && (
            <div className="flex justify-between text-sm items-baseline">
              <span style={{ color: 'rgba(245,240,232,0.65)' }}>Price</span>
              <span className="text-lg font-bold" style={{ color: priceColor }}>
                ${service.price}
                <span
                  className="text-xs font-normal"
                  style={{ color: 'rgba(245,240,232,0.55)' }}
                >
                  + tax
                </span>
              </span>
            </div>
          )}
          <div>
            <p className="text-xs mb-2" style={{ color: 'rgba(245,240,232,0.55)' }}>
              {isPrivate ? 'Available with' : 'Taught by'}
            </p>
            <div className="flex gap-2 flex-wrap">
              {serviceInstructors.map((ins) => (
                <span
                  key={ins.id}
                  className="text-xs px-2 py-1 rounded-full"
                  style={{
                    backgroundColor: 'rgba(201,163,93,0.1)',
                    color: '#e8d5a8',
                    border: '1px solid rgba(201,163,93,0.2)',
                  }}
                >
                  {ins.name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Link
          href={`/book?service=${service.id}`}
          className="mt-6 w-full inline-flex items-center justify-center py-3 rounded-xl font-medium text-sm transition-colors"
          style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
        >
          {isPrivate ? 'Book This Session' : 'Book This Class'}
        </Link>
      </div>
    );
  };

  const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="mb-10">
      <div className="flex items-center gap-4 mb-3">
        <div className="h-px flex-1" style={{ backgroundColor: 'rgba(201,163,93,0.2)' }} />
        <h2
          className="text-2xl md:text-3xl px-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
        >
          {title}
        </h2>
        <div className="h-px flex-1" style={{ backgroundColor: 'rgba(201,163,93,0.2)' }} />
      </div>
      {subtitle && (
        <p className="text-center text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            What We Offer
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Our Services
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
            From personalized kinesiology sessions to group classes and dance programs — find the perfect fit for your wellness journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Private Sessions */}
        <div>
          <SectionTitle
            title="Private Sessions"
            subtitle="One-on-one kinesiology services with Diana Cherkashin & Nadia Cherkashin"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {privateSessions.map((service) => (
              <ServiceCard key={service.id} service={service} isPrivate />
            ))}
          </div>
          <div
            className="mt-6 p-4 rounded-xl text-sm text-center"
            style={{
              backgroundColor: 'rgba(201,163,93,0.08)',
              border: '1px solid rgba(201,163,93,0.2)',
              color: '#e8d5a8',
            }}
          >
            💳 Insurance receipts available for naturopathy and massage therapy sessions.
          </div>
        </div>

        {/* Group Classes */}
        <div>
          <SectionTitle
            title="Group Classes"
            subtitle="Led by Diana Cherkashin & Jess Moryoussef"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupClasses.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Dance Academy N */}
        <div>
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(201,163,93,0.15)' }} />
              <div className="px-4 text-center">
                <h2
                  className="text-2xl md:text-3xl"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  Dance Academy N
                </h2>
                <p className="text-sm font-medium mt-1" style={{ color: '#c9a35d' }}>
                  Group Classes &amp; Performances
                </p>
              </div>
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(201,163,93,0.15)' }} />
            </div>
            <p className="text-center text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
              Belly dance, children&apos;s dance programs, workshops, and special event performances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {danceClasses.map((service) => (
              <ServiceCard key={service.id} service={service} variant="dance" />
            ))}
            {performances && (
              <div
                className="rounded-2xl p-7 flex flex-col"
                style={{
                  background: 'linear-gradient(135deg, rgba(201,163,93,0.08) 0%, #241608 100%)',
                  border: '1px solid rgba(201,163,93,0.25)',
                }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: 'rgba(201,163,93,0.12)' }}
                  >
                    {performances.icon}
                  </div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ color: '#c9a35d', backgroundColor: 'rgba(201,163,93,0.12)' }}
                  >
                    Event
                  </span>
                </div>
                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  {performances.name}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1 mb-6"
                  style={{ color: 'rgba(245,240,232,0.65)' }}
                >
                  {performances.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-auto w-full inline-flex items-center justify-center py-3 rounded-xl font-medium text-sm transition-colors"
                  style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
                >
                  Contact Us to Book
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* CTA */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#241608', borderTop: '1px solid rgba(201,163,93,0.15)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Not sure which service is right for you?
          </h2>
          <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
            Our team is happy to guide you to the best starting point based on your goals.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-colors"
            style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
          >
            Get Personalized Advice
          </Link>
        </div>
      </section>
    </div>
  );
}
