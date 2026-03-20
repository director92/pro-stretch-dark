import Link from 'next/link';

const values = [
  {
    icon: '✦',
    title: 'Flexibility is a Skill',
    description:
      "Most people think suppleness is something you're born with. Diana's life is proof that it isn't. It's built — systematically, with the right guidance. That belief is at the core of everything we do at Pro Stretch.",
  },
  {
    icon: '◇',
    title: 'Expert, Personalized Care',
    description:
      "Diana holds a B.Sc. in Kinesiology from the Université de Montréal and brings over 20 years of elite athletic experience to every session. You're not getting generic programming — you're getting a plan built around your body.",
  },
  {
    icon: '✿',
    title: 'A Space for Everyone',
    description:
      'Pro Stretch Studio is for athletes, desk workers, people recovering from injury, and everyone in between. The methods Diana developed for elite competition are now available to anyone who wants to move better and feel stronger.',
  },
];

const timeline = [
  {
    year: '2004',
    title: 'The athlete years begin',
    body: "Diana begins competing in rhythmic gymnastics at an elite level — a discipline that demands extraordinary flexibility, precision, and resilience. Over the next decade, she becomes an 8-time Québec provincial champion while simultaneously training in classical ballet at the École Supérieure de Ballet du Québec.",
  },
  {
    year: '2012',
    title: 'Becoming her own specialist',
    body: "Years of competing every weekend with no recovery time force Diana to develop her own approach to injury management. Her extreme flexibility places her outside the range of standard clinical protocols — so she studies her own body, tests methods, and builds a system that actually works.",
  },
  {
    year: '2016',
    title: 'The coaching begins',
    body: "Diana starts sharing what she's learned — first with fellow athletes, then with a wider community. The results speak for themselves. People who had struggled with pain, stiffness, and limited mobility begin moving freely again.",
  },
  {
    year: '2019',
    title: 'The science catches up',
    body: "Diana formalizes her knowledge with a B.Sc. in Kinesiology from the Université de Montréal — merging two decades of lived experience with clinical science. The foundation for Pro Stretch is officially in place.",
  },
  {
    year: '2020',
    title: 'Pro Stretch Studio opens',
    body: "Pro Stretch MTL opens its doors in Montréal. The vision: a boutique studio where the movement methods Diana spent 20 years developing are available to everyone — not just elite athletes. Private sessions, personalized programming, real results.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: '#1c1008', color: '#f5f0e8' }}>

      {/* Hero — dark */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: '#1c1008' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #c9a35d 0%, transparent 60%)' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#c9a35d' }}>
            The Story Behind Pro Stretch
          </p>
          <h1 className="text-4xl md:text-6xl mb-6 leading-tight" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>
            Built from 20 years<br />
            <em style={{ color: '#c9a35d' }}>of living it</em>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto" style={{ color: 'rgba(245,240,232,0.85)' }}>
            Pro Stretch Studio exists because Diana Cherkashin spent two decades as an elite
            athlete learning what the body truly needs — and realized that knowledge
            shouldn&apos;t be reserved for competitive sport.
          </p>
        </div>
      </section>

      {/* Diana's story — dark */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#c9a35d' }}>
              Meet Diana
            </p>
            <h2 className="text-3xl md:text-4xl mb-8 leading-tight" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>
              8× Québec champion.<br />
              <em style={{ color: '#c9a35d' }}>Kinesiologist. Founder.</em>
            </h2>
            <div className="space-y-5 leading-relaxed" style={{ color: 'rgba(245,240,232,0.85)' }}>
              <p>
                Before Diana Cherkashin was a kinesiologist or a studio founder, she was a
                competitive rhythmic gymnast — an <strong style={{ color: '#f5f0e8' }}>8-time Québec provincial champion</strong> who
                simultaneously trained in classical ballet at the École Supérieure de Ballet
                du Québec. Two disciplines, one body, pushed to its absolute limits.
              </p>
              <p>
                Competing every weekend left almost no time to recover. When injuries came,
                standard clinical protocols didn&apos;t apply — Diana&apos;s flexibility was simply
                beyond what most therapists had encountered. So she did what her training
                had taught her: she got methodical. She studied her own body, tested
                approaches, and built a system that actually worked.
              </p>
              <p>
                What she built over those years — a deeply intuitive, science-backed
                approach to flexibility, mobility, and injury recovery — became the foundation
                of Pro Stretch Studio.
              </p>
              <p>
                In 2019 she graduated with a <strong style={{ color: '#f5f0e8' }}>B.Sc. in Kinesiology from the Université de
                Montréal</strong>, formalizing two decades of embodied knowledge. In 2020, she opened
                the doors to Pro Stretch MTL with one clear mission: <strong style={{ color: '#f5f0e8' }}>make the tools of elite
                movement accessible to everyone.</strong>
              </p>
            </div>

            {/* Quote */}
            <blockquote className="mt-10 pl-6" style={{ borderLeft: '4px solid #c9a35d' }}>
              <p className="text-xl italic leading-relaxed" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#e8d5a8' }}>
                &ldquo;I spent 20 years learning what my body needed. Now I&apos;m here to help you understand yours.&rdquo;
              </p>
              <footer className="mt-3 text-sm uppercase tracking-wider" style={{ color: 'rgba(245,240,232,0.65)' }}>
                — Diana Cherkashin, Founder
              </footer>
            </blockquote>
          </div>

          {/* Stats + credentials */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '8×', label: 'Québec Provincial Champion' },
                { value: '20+', label: 'Years of Movement Experience' },
                { value: 'B.Sc.', label: 'Kinesiology — UdeM' },
                { value: '2020', label: 'Pro Stretch Studio Founded' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl p-6 text-center" style={{ background: '#241608', border: '1px solid rgba(201,163,93,0.18)' }}>
                  <p className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#c9a35d' }}>
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider leading-snug" style={{ color: 'rgba(245,240,232,0.8)' }}>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Credentials list */}
            <div className="rounded-2xl p-8" style={{ background: '#241608', border: '1px solid rgba(201,163,93,0.18)' }}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] mb-5" style={{ color: '#c9a35d' }}>Credentials & Background</p>
              <ul className="space-y-3">
                {[
                  '8× Québec Rhythmic Gymnastics Champion',
                  'Classical Ballet — École Supérieure de Ballet du Québec',
                  'B.Sc. Kinesiology — Université de Montréal, 2019',
                  'Certified Kinesiologist',
                  'Founder, Pro Stretch MTL — Est. 2020',
                  'Competing & coaching experience since 2004',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(245,240,232,0.9)' }}>
                    <span className="mt-0.5 flex-shrink-0" style={{ color: '#c9a35d' }}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values — dark */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#150e06', borderTop: '1px solid rgba(201,163,93,0.15)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#c9a35d' }}>What Guides Us</p>
            <h2 className="text-3xl md:text-4xl" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl p-8" style={{ background: '#1c1008', border: '1px solid rgba(201,163,93,0.18)' }}>
                <div className="text-2xl mb-4" style={{ color: '#c9a35d' }}>{value.icon}</div>
                <h3 className="text-xl mb-3" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>{value.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.85)' }}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline — dark */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#c9a35d' }}>The Journey</p>
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>How We Got Here</h2>
        </div>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px hidden sm:block" style={{ background: 'rgba(201,163,93,0.2)' }} />
          <div className="space-y-10">
            {timeline.map((item) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold z-10 shadow-md" style={{ background: '#c9a35d', color: '#0d0804' }}>
                  {item.year.slice(2)}
                </div>
                <div className="rounded-2xl p-6 flex-1" style={{ background: '#1c1008', border: '1px solid rgba(201,163,93,0.15)' }}>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#c9a35d' }}>{item.year}</p>
                  <h3 className="text-lg mb-2" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.85)' }}>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — dark */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center" style={{ background: '#c9a35d' }}>
        <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#0d0804' }}>
          Ready to move better?
        </h2>
        <p className="mb-10 max-w-md mx-auto" style={{ color: 'rgba(13,8,4,0.7)' }}>
          Whether you&apos;re recovering from injury, looking to improve performance,
          or simply want to feel better in your body — Diana is here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/book" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium shadow-md transition-colors" style={{ background: '#0d0804', color: '#c9a35d' }}>
            Book a Session
          </Link>
          <Link href="/services" className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-all" style={{ border: '2px solid #0d0804', color: '#0d0804' }}>
            View Services
          </Link>
        </div>
      </section>

    </div>
  );
}
