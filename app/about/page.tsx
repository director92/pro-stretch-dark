import Link from 'next/link';

const values = [
  {
    icon: '✦',
    title: 'Movement as Medicine',
    description:
      'We believe the body heals when it moves well. Every session — whether a group class or a private kinesiology appointment — is designed to improve how you feel, recover, and perform in your everyday life.',
  },
  {
    icon: '◇',
    title: 'Expert, Personalized Care',
    description:
      'Our team brings real credentials and genuine passion to every session. Diana Cherkashin is a certified kinesiologist. Nadia Cherkashin is a certified massotherapist. Dance Academy N brings years of professional dance training. You are in good hands.',
  },
  {
    icon: '✿',
    title: 'A Space for Everyone',
    description:
      'Pro Stretch Studio is for athletes, kids, adults recovering from injury, and anyone who wants to move better. We welcome all ages, backgrounds, and fitness levels — no judgment, no intimidation, just progress.',
  },
];

const timeline = [
  {
    year: '2019',
    title: 'Pro Stretch Studio is born',
    body: 'Diana Cherkashin, certified kinesiologist, opens Pro Stretch Studio in Montréal with a clear vision: help people move better, recover faster, and feel stronger through expert kinesiology and guided movement.',
  },
  {
    year: '2021',
    title: 'Nadia joins the team',
    body: 'Certified massotherapist Nadia Cherkashin joins Pro Stretch, adding deep tissue and sports massage to the offering — along with insurance-covered sessions for clients needing therapeutic care.',
  },
  {
    year: '2022',
    title: 'Dance Academy N launches',
    body: 'The studio expands with Dance Academy N — belly dance group classes, children\'s dance programs, and special event performances, bringing a new dimension of movement and joy to the community.',
  },
  {
    year: '2024',
    title: 'Growing in Montréal',
    body: 'Now based at 4865 Rue Jean-Talon O, the studio continues to grow with expanded class offerings, new instructors, and a growing community of clients of all ages and fitness levels.',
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
            Pro Stretch Studio was built on a simple belief: that expert movement guidance
            should be accessible, personalized, and delivered in a space where everyone
            feels welcome — from kids to competitive athletes to those recovering from injury.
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
                Pro Stretch Studio was founded by Diana Cherkashin, a certified kinesiologist
                with a passion for helping people move better and live without pain. What
                started as personalized kinesiology sessions has grown into a full wellness hub
                in the heart of Montréal.
              </p>
              <p>
                Today the studio offers one-on-one kinesiology, massotherapy with insurance
                receipts, group stretch and Pilates classes, and a full dance program through
                Dance Academy N — belly dance, children&apos;s classes, workshops, and
                performances for events.
              </p>
              <p>
                Every service is built around the same core belief: that movement is medicine,
                and that everyone — regardless of age, fitness level, or background —
                deserves access to expert guidance in a welcoming space.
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

