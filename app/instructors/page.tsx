import Link from 'next/link';
import { instructors } from '@/data/instructors';
import { services } from '@/data/services';

export default function InstructorsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            The Team
          </p>
          <h1
            className="text-4xl md:text-5xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Meet Your Instructors
          </h1>
          <p className="text-warm-gray text-lg max-w-xl mx-auto">
            Our instructors bring diverse expertise, genuine passion, and years of
            dedicated practice to every session they lead.
          </p>
        </div>
      </section>

      {/* Instructor grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {instructors.map((instructor) => {
            const instructorServices = services.filter((s) =>
              s.instructors.includes(instructor.id)
            );
            return (
              <div
                key={instructor.id}
                className="bg-white rounded-2xl shadow-sm border border-cream-dark p-8 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start gap-6 mb-6">
                  {/* Avatar */}
                  <div
                    className={`w-20 h-20 rounded-full ${instructor.colorClass} flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-md`}
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                  >
                    {instructor.initials}
                  </div>
                  <div>
                    <h2
                      className="text-xl md:text-2xl text-charcoal mb-1"
                      style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                    >
                      {instructor.name}
                    </h2>
                    <p className="text-sage font-medium text-sm">{instructor.specialty}</p>
                  </div>
                </div>

                <p className="text-warm-gray text-sm leading-relaxed mb-6">{instructor.bio}</p>

                {/* Services */}
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-warm-gray mb-3">
                    Services Offered
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {instructorServices.map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-3 py-1.5 rounded-full border border-cream-dark bg-cream text-charcoal"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/book?instructor=${instructor.id}`}
                  className="inline-flex items-center justify-center w-full bg-cream-dark text-charcoal py-3 rounded-xl text-sm font-medium hover:bg-sage hover:text-white transition-all duration-200"
                >
                  Book with {instructor.name.split(' ')[0]}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Join the team CTA */}
      <section className="bg-cream-dark py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl text-charcoal mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Passionate about wellness?
          </h2>
          <p className="text-warm-gray mb-8">
            We're always looking for talented instructors to join the Pro Stretch Studio family.
            If you have expertise in movement, mindfulness, or bodywork, we'd love to
            hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

