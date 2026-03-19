import Link from 'next/link';
import { services } from '@/data/services';
import { instructors } from '@/data/instructors';
import { schedule } from '@/data/schedule';

const categoryIcons: Record<string, string> = {
  pilates: '✦',
  'belly-dancing': '✿',
  stretching: '◇',
  massage: '◈',
};

const categoryLabels: Record<string, string> = {
  pilates: 'Pilates',
  'belly-dancing': 'Belly Dancing',
  stretching: 'Stretching',
  massage: 'Massage',
};

const categoryColors: Record<string, string> = {
  pilates: '#7c9a7e',
  'belly-dancing': '#c9847a',
  stretching: '#f59e0b',
  massage: '#8b5cf6',
};

export default function Home() {
  const featuredServices = services.slice(0, 4);
  const featuredInstructors = instructors.slice(0, 4);
  const weeklyHighlights = schedule.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-cream-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #7c9a7e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #c9847a 0%, transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              Boutique Wellness Studio
            </p>
            <h1
              className="text-5xl md:text-7xl text-charcoal leading-tight mb-6"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Move.{' '}
              <span className="text-sage">Breathe.</span>{' '}
              Transform.
            </h1>
            <p className="text-lg md:text-xl text-warm-gray leading-relaxed mb-10 max-w-xl">
              Discover a sanctuary where expert-led Pilates, Belly Dancing, guided
              Stretching, and healing Massage come together to elevate your
              wellbeing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book"
                className="inline-flex items-center justify-center bg-sage text-white px-8 py-4 rounded-full text-base font-medium hover:bg-sage-dark transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Book a Session
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center border-2 border-sage text-sage px-8 py-4 rounded-full text-base font-medium hover:bg-sage hover:text-white transition-all duration-200"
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
                'linear-gradient(135deg, transparent 40%, rgba(124,154,126,0.08) 40%)',
            }}
          />
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            What We Offer
          </p>
          <h2
            className="text-3xl md:text-4xl text-charcoal"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Classes & Private Sessions
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: '#f0f7f0' }}
              >
                {service.icon}
              </div>
              <h3
                className="text-lg text-charcoal mb-2"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {service.name}
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed flex-1 mb-4">
                {service.description.substring(0, 100)}...
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sage font-semibold">${service.price}</span>
                <span className="text-xs text-warm-gray">{service.duration} min</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sage font-medium hover:text-sage-dark transition-colors"
          >
            View all services
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Weekly highlights */}
      <section className="bg-cream-dark py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
              This Week
            </p>
            <h2
              className="text-3xl md:text-4xl text-charcoal"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Upcoming Classes
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {weeklyHighlights.map((cls) => (
              <div
                key={cls.id}
                className={`category-${cls.category} rounded-xl p-5`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray mb-1">
                      {cls.day} · {cls.time}
                    </p>
                    <h3
                      className="text-base text-charcoal"
                      style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                    >
                      {cls.className}
                    </h3>
                  </div>
                  <span
                    className="text-xs px-2 py-1 rounded-full text-white font-medium"
                    style={{ backgroundColor: categoryColors[cls.category] }}
                  >
                    {categoryLabels[cls.category]}
                  </span>
                </div>
                <p className="text-sm text-warm-gray">
                  with {cls.instructor} · {cls.duration} min
                </p>
                <p className="text-xs mt-2 text-warm-gray">
                  {cls.spotsLeft <= 3 ? (
                    <span className="text-rose font-medium">{cls.spotsLeft} spots left</span>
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
              className="inline-flex items-center justify-center bg-charcoal text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Full Weekly Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* Instructors preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Expert Guidance
          </p>
          <h2
            className="text-3xl md:text-4xl text-charcoal"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Meet Your Instructors
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredInstructors.map((instructor) => (
            <div
              key={instructor.id}
              className="text-center group"
            >
              <div
                className={`w-20 h-20 rounded-full ${instructor.colorClass} flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-md group-hover:scale-105 transition-transform duration-200`}
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {instructor.initials}
              </div>
              <h3
                className="text-lg text-charcoal mb-1"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {instructor.name}
              </h3>
              <p className="text-sm text-sage font-medium mb-3">{instructor.specialty}</p>
              <p className="text-sm text-warm-gray leading-relaxed">
                {instructor.bio.substring(0, 90)}...
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/instructors"
            className="inline-flex items-center gap-2 text-sage font-medium hover:text-sage-dark transition-colors"
          >
            Meet the full team
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-sage py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: '5+', label: 'Years in the community' },
            { value: '4', label: 'Expert instructors' },
            { value: '18+', label: 'Classes per week' },
            { value: '200+', label: 'Active members' },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                {stat.value}
              </p>
              <p className="text-sm text-sage-light uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-rose text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Ready to begin?
          </p>
          <h2
            className="text-3xl md:text-5xl text-charcoal mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Your transformation starts with one session.
          </h2>
          <p className="text-warm-gray text-lg mb-10">
            Whether you're new to wellness or deepening an existing practice, we have a
            class or private session perfectly suited to you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-rose text-white px-8 py-4 rounded-full text-base font-medium hover:bg-rose-dark transition-colors shadow-md"
            >
              Book Your First Session
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center border-2 border-charcoal text-charcoal px-8 py-4 rounded-full text-base font-medium hover:bg-charcoal hover:text-white transition-all duration-200"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
