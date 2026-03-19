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

  const ServiceCard = ({ service, color = 'sage', isPrivate = false }: { service: typeof services[0], color?: string, isPrivate?: boolean }) => {
    const serviceInstructors = getInstructors(service.instructors);
    const bgIcon = isPrivate ? '#fdf3f2' : color === 'purple' ? '#f5f0ff' : '#f0f7f0';
    const badgeColor = isPrivate ? 'text-rose bg-red-50' : color === 'purple' ? 'text-purple-600 bg-purple-50' : 'text-sage bg-green-50';
    const badgeText = isPrivate ? 'Private' : 'Group';
    const btnColor = isPrivate ? 'bg-rose hover:bg-rose-dark' : color === 'purple' ? 'bg-purple-500 hover:bg-purple-600' : 'bg-sage hover:bg-sage-dark';

    return (
      <div className="bg-white rounded-2xl p-7 shadow-sm border border-cream-dark hover:shadow-md transition-all duration-200 flex flex-col">
        <div className="flex items-start justify-between mb-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: bgIcon }}>
            {service.icon}
          </div>
          <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${badgeColor}`}>
            {badgeText}
          </span>
        </div>
        <h3 className="text-xl text-charcoal mb-3" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
          {service.name}
        </h3>
        <p className="text-sm text-warm-gray leading-relaxed flex-1 mb-6">{service.description}</p>
        <div className="border-t border-cream-dark pt-5 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-warm-gray">Duration</span>
            <span className="font-medium text-charcoal">{service.duration} min</span>
          </div>
          {service.price > 0 && (
            <div className="flex justify-between text-sm items-baseline">
              <span className="text-warm-gray">Price</span>
              <span className={`text-lg font-bold ${isPrivate ? 'text-rose' : color === 'purple' ? 'text-purple-600' : 'text-sage'}`}>
                ${service.price}<span className="text-xs font-normal text-warm-gray">+ tax</span>
              </span>
            </div>
          )}
          <div>
            <p className="text-xs text-warm-gray mb-2">{isPrivate ? 'Available with' : 'Taught by'}</p>
            <div className="flex gap-2 flex-wrap">
              {serviceInstructors.map((ins) => (
                <span key={ins.id} className="text-xs px-2 py-1 rounded-full bg-cream-dark text-charcoal">{ins.name}</span>
              ))}
            </div>
          </div>
        </div>
        <Link href={`/book?service=${service.id}`} className={`mt-6 w-full inline-flex items-center justify-center text-white py-3 rounded-xl font-medium text-sm transition-colors ${btnColor}`}>
          {isPrivate ? 'Book This Session' : 'Book This Class'}
        </Link>
      </div>
    );
  };

  const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
    <div className="mb-10">
      <div className="flex items-center gap-4 mb-3">
        <div className="h-px flex-1 bg-cream-dark" />
        <h2 className="text-2xl md:text-3xl text-charcoal px-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
          {title}
        </h2>
        <div className="h-px flex-1 bg-cream-dark" />
      </div>
      {subtitle && <p className="text-center text-sm text-warm-gray">{subtitle}</p>}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">What We Offer</p>
          <h1 className="text-4xl md:text-5xl text-charcoal mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            Our Services
          </h1>
          <p className="text-warm-gray text-lg max-w-xl mx-auto">
            From personalized kinesiology sessions to group classes and dance programs â€” find the perfect fit for your wellness journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Private Sessions â€” Pro Stretch */}
        <div>
          <SectionTitle title="Private Sessions" subtitle="One-on-one kinesiology services with Diana Cherkashin & Nadia Cherkashin" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {privateSessions.map((service) => (
              <ServiceCard key={service.id} service={service} isPrivate />
            ))}
          </div>
          <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-xl text-sm text-sage text-center">
            ðŸ’³ Insurance receipts available for naturopathy and massage therapy sessions.
          </div>
        </div>

        {/* Group Classes â€” Pro Stretch */}
        <div>
          <SectionTitle title="Group Classes" subtitle="Led by Diana Cherkashin & Jess Moryoussef" />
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
              <div className="h-px flex-1 bg-purple-100" />
              <div className="px-4 text-center">
                <h2 className="text-2xl md:text-3xl text-charcoal" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
                  Dance Academy N
                </h2>
                <p className="text-sm text-purple-500 font-medium mt-1">Group Classes & Performances</p>
              </div>
              <div className="h-px flex-1 bg-purple-100" />
            </div>
            <p className="text-center text-sm text-warm-gray">Belly dance, children&apos;s dance programs, workshops, and special event performances.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {danceClasses.map((service) => (
              <ServiceCard key={service.id} service={service} color="purple" />
            ))}
            {performances && (
              <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-7 shadow-sm border border-purple-100 flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: '#f5f0ff' }}>
                    {performances.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full">Event</span>
                </div>
                <h3 className="text-xl text-charcoal mb-3" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
                  {performances.name}
                </h3>
                <p className="text-sm text-warm-gray leading-relaxed flex-1 mb-6">{performances.description}</p>
                <Link href="/contact" className="mt-auto w-full inline-flex items-center justify-center bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl font-medium text-sm transition-colors">
                  Contact Us to Book
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* CTA */}
      <section className="bg-sage py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            Not sure which service is right for you?
          </h2>
          <p className="text-sage-light mb-8">Our team is happy to guide you to the best starting point based on your goals.</p>
          <Link href="/contact" className="inline-flex items-center justify-center bg-white text-sage px-8 py-4 rounded-full font-medium hover:bg-cream transition-colors">
            Get Personalized Advice
          </Link>
        </div>
      </section>
    </div>
  );
}

