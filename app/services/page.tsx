import Link from 'next/link';
import { services } from '@/data/services';
import { instructors } from '@/data/instructors';

export default function ServicesPage() {
  const groupClasses = services.filter((s) => s.category === 'group');
  const privateSessions = services.filter((s) => s.category === 'private');

  const getInstructors = (ids: string[]) =>
    instructors.filter((i) => ids.includes(i.id));

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            What We Offer
          </p>
          <h1
            className="text-4xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Our Services
          </h1>
          <p className="text-warm-gray text-lg max-w-xl mx-auto">
            From energizing group classes to deeply personal one-on-one sessions —
            find the perfect fit for your wellness journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Group Classes */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-cream-dark" />
            <h2
              className="text-2xl md:text-3xl text-charcoal px-4"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Group Classes
            </h2>
            <div className="h-px flex-1 bg-cream-dark" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupClasses.map((service) => {
              const serviceInstructors = getInstructors(service.instructors);
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-cream-dark hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ backgroundColor: '#f0f7f0' }}
                    >
                      {service.icon}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sage bg-green-50 px-3 py-1 rounded-full">
                      Group
                    </span>
                  </div>

                  <h3
                    className="text-xl text-charcoal mb-3"
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                  >
                    {service.name}
                  </h3>
                  <p className="text-sm text-warm-gray leading-relaxed flex-1 mb-6">
                    {service.description}
                  </p>

                  <div className="border-t border-cream-dark pt-5 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-warm-gray">Duration</span>
                      <span className="font-medium text-charcoal">{service.duration} min</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-warm-gray">Drop-in price</span>
                      <span className="text-xl font-bold text-sage">${service.price}</span>
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray mb-2">Taught by</p>
                      <div className="flex gap-2 flex-wrap">
                        {serviceInstructors.map((ins) => (
                          <span
                            key={ins.id}
                            className="text-xs px-2 py-1 rounded-full bg-cream-dark text-charcoal"
                          >
                            {ins.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/book?service=${service.id}`}
                    className="mt-6 w-full inline-flex items-center justify-center bg-sage text-white py-3 rounded-xl font-medium text-sm hover:bg-sage-dark transition-colors"
                  >
                    Book This Class
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Private Sessions */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-cream-dark" />
            <h2
              className="text-2xl md:text-3xl text-charcoal px-4"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Private Sessions
            </h2>
            <div className="h-px flex-1 bg-cream-dark" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {privateSessions.map((service) => {
              const serviceInstructors = getInstructors(service.instructors);
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-cream-dark hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ backgroundColor: '#fdf3f2' }}
                    >
                      {service.icon}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-rose bg-red-50 px-3 py-1 rounded-full">
                      Private
                    </span>
                  </div>

                  <h3
                    className="text-xl text-charcoal mb-3"
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                  >
                    {service.name}
                  </h3>
                  <p className="text-sm text-warm-gray leading-relaxed flex-1 mb-6">
                    {service.description}
                  </p>

                  <div className="border-t border-cream-dark pt-5 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-warm-gray">Duration</span>
                      <span className="font-medium text-charcoal">{service.duration} min</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-warm-gray">Starting from</span>
                      <span className="text-xl font-bold text-rose">${service.price}</span>
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray mb-2">Available with</p>
                      <div className="flex gap-2 flex-wrap">
                        {serviceInstructors.map((ins) => (
                          <span
                            key={ins.id}
                            className="text-xs px-2 py-1 rounded-full bg-cream-dark text-charcoal"
                          >
                            {ins.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/book?service=${service.id}`}
                    className="mt-6 w-full inline-flex items-center justify-center bg-rose text-white py-3 rounded-xl font-medium text-sm hover:bg-rose-dark transition-colors"
                  >
                    Book This Session
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FAQ strip */}
      <section className="bg-sage py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Not sure which service is right for you?
          </h2>
          <p className="text-sage-light mb-8">
            Our instructors are happy to recommend a starting point based on your goals and
            experience level.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-sage px-8 py-4 rounded-full font-medium hover:bg-cream transition-colors"
          >
            Get Personalized Advice
          </Link>
        </div>
      </section>
    </div>
  );
}
