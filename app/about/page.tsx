import Link from 'next/link';

const values = [
  {
    icon: '✦',
    title: 'Intentional Practice',
    description:
      'We believe that lasting transformation comes from consistency, not intensity. Every class and session is designed to meet you where you are and build from there — sustainably, mindfully, joyfully.',
  },
  {
    icon: '◇',
    title: 'Expert Guidance',
    description:
      'Our instructors are more than teachers — they are committed practitioners who bring deep personal experience to everything they share. We hold ourselves to the highest standards of education and care.',
  },
  {
    icon: '✿',
    title: 'Inclusive Community',
    description:
      'Luminary is a place where every body is welcomed without judgment. We celebrate diversity of age, background, and ability, and we build our programming to reflect that commitment to genuine inclusivity.',
  },
];

const timeline = [
  {
    year: '2019',
    title: 'A dream takes shape',
    body: 'Founder Sarah Chen opens the original Luminary Studio with just two weekly Pilates classes and a vision for a different kind of wellness space — one grounded in expertise, warmth, and accessibility.',
  },
  {
    year: '2020',
    title: 'Growing through challenge',
    body: 'Despite navigating the pandemic, the community rallied and the studio adapted, offering virtual classes and building a loyal member base that carried us forward.',
  },
  {
    year: '2022',
    title: 'The team expands',
    body: 'Lina, Mike, and Aisha join the Luminary family, bringing belly dancing, massage therapy, and restorative stretching to our offerings and tripling the weekly class count.',
  },
  {
    year: '2024',
    title: 'New home, deeper roots',
    body: "We moved into our current sun-drenched studio in San Francisco's Wellness District — a 2,000 sq ft sanctuary built specifically for the kind of deep, unhurried work we believe in.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-cream-dark py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 70% 50%, #7c9a7e 0%, transparent 60%)',
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Our Story
          </p>
          <h1
            className="text-4xl md:text-6xl text-charcoal mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            A Studio Built on Belief
          </h1>
          <p className="text-warm-gray text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Luminary Studio was born from a simple conviction: that everyone deserves
            access to expert wellness guidance in a space that feels warm, welcoming,
            and utterly non-intimidating.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2
              className="text-3xl md:text-4xl text-charcoal mb-6"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              More than a studio — a community
            </h2>
            <div className="space-y-4 text-warm-gray leading-relaxed">
              <p>
                When Sarah Chen started teaching Pilates from a rented room in 2019, she
                wasn't trying to build a business. She was trying to share something that had
                genuinely changed her life. Pilates had healed her from a chronic back injury,
                reconnected her to her body, and given her a sense of agency she hadn't felt
                since childhood.
              </p>
              <p>
                What she discovered — quickly, and somewhat surprisingly — was that she wasn't
                alone. Her small classes filled up. Students started bringing their friends.
                People who had never considered themselves "wellness people" began showing up
                every week, then every day.
              </p>
              <p>
                Luminary Studio is the result of five years of listening to those people:
                understanding what they needed, what scared them, and what kept them coming
                back. It's shaped by their feedback, their trust, and the community they've
                built with each other.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '5+', label: 'Years of community', color: 'bg-sage' },
              { value: '4', label: 'Expert instructors', color: 'bg-rose' },
              { value: '18+', label: 'Classes each week', color: 'bg-amber-500' },
              { value: '200+', label: 'Active members', color: 'bg-purple-500' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark text-center"
              >
                <div
                  className={`w-12 h-12 rounded-full ${stat.color} flex items-center justify-center mx-auto mb-3`}
                />
                <p
                  className="text-4xl font-bold text-charcoal mb-1"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-warm-gray uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-dark py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
              What Guides Us
            </p>
            <h2
              className="text-3xl md:text-4xl text-charcoal"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-cream-dark"
              >
                <div className="text-3xl mb-4 text-sage">{value.icon}</div>
                <h3
                  className="text-xl text-charcoal mb-3"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {value.title}
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <p className="text-sage text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            The Journey
          </p>
          <h2
            className="text-3xl md:text-4xl text-charcoal"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            How We Got Here
          </h2>
        </div>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-cream-dark hidden sm:block" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-sage flex items-center justify-center text-white text-xs font-bold z-10 shadow-md">
                  {item.year.slice(2)}
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark flex-1">
                  <p className="text-xs font-semibold text-sage uppercase tracking-wider mb-1">
                    {item.year}
                  </p>
                  <h3
                    className="text-lg text-charcoal mb-2"
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-warm-gray leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage py-20 px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2
          className="text-3xl md:text-4xl mb-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          Come find your practice
        </h2>
        <p className="text-sage-light mb-10 max-w-md mx-auto">
          Whether you're a beginner or a seasoned practitioner, there's a place for you here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center bg-white text-sage px-8 py-4 rounded-full font-medium hover:bg-cream transition-colors shadow-md"
          >
            Book a Session
          </Link>
          <Link
            href="/schedule"
            className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-sage transition-all"
          >
            View the Schedule
          </Link>
        </div>
      </section>
    </div>
  );
}
