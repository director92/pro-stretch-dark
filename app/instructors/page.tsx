import Link from 'next/link';
import { instructors } from '@/data/instructors';
import { services } from '@/data/services';

export default function InstructorsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#c9a35d' }}
          >
            The Team
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Meet Your Instructors
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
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
                className="rounded-2xl p-8 hover:shadow-md transition-shadow duration-200"
                style={{
                  backgroundColor: '#241608',
                  border: '1px solid rgba(201,163,93,0.18)',
                }}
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
                      className="text-xl md:text-2xl mb-1"
                      style={{
                        fontFamily: 'var(--font-playfair), Georgia, serif',
                        color: '#f5f0e8',
                      }}
                    >
                      {instructor.name}
                    </h2>
                    <p className="font-medium text-sm" style={{ color: '#c9a35d' }}>
                      {instructor.specialty}
                    </p>
                  </div>
                </div>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'rgba(245,240,232,0.65)' }}
                >
                  {instructor.bio}
                </p>

                {/* Services */}
                <div className="mb-6">
                  <h3
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: 'rgba(245,240,232,0.55)' }}
                  >
                    Services Offered
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {instructorServices.map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-3 py-1.5 rounded-full"
                        style={{
                          border: '1px solid rgba(201,163,93,0.2)',
                          backgroundColor: 'rgba(201,163,93,0.08)',
                          color: '#e8d5a8',
                        }}
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/book?instructor=${instructor.id}`}
                  className="inline-flex items-center justify-center w-full py-3 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
                >
                  Book with {instructor.name.split(' ')[0]}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Join the team CTA */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#150e06' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Passionate about wellness?
          </h2>
          <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
            We're always looking for talented instructors to join the Pro Stretch Studio family.
            If you have expertise in movement, mindfulness, or bodywork, we'd love to
            hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-colors"
            style={{ backgroundColor: '#c9a35d', color: '#0d0804' }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
