
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Link from 'next/link'

const resources = [
  {
    number: '01',
    category: 'DATING',
    title: 'Dating Advice',
    description:
      'Navigate modern dating with greater confidence and intention. Explore guidance on first dates, compatibility, communication, and recognizing meaningful connections.',
    href: '/resources/dating-advice',
    linkText: 'Explore Dating Advice',
    gradient: 'from-blue-500 to-indigo-500',
    background: 'bg-blue-50',
    icon: '♡',
  },
  {
    number: '02',
    category: 'RELATIONSHIPS',
    title: 'Building Healthy Relationships',
    description:
      'Discover what it takes to create and maintain a meaningful partnership. Learn about trust, emotional intimacy, healthy communication, and growing together.',
    href: '/resources/relationships',
    linkText: 'Explore Relationships',
    gradient: 'from-rose-500 to-pink-500',
    background: 'bg-rose-50',
    icon: '∞',
  },
  {
    number: '03',
    category: 'PERSONALIZED GUIDANCE',
    title: 'Matchly Coaching',
    description:
      'Explore how personalized coaching can help you navigate your dating journey, understand your relationship goals, and develop meaningful connections with guidance along the way.',
    href: '/subscribe',
    linkText: 'Discover Matchly Coaching',
    gradient: 'from-violet-500 to-rose-500',
    background: 'bg-violet-50',
    icon: '✧',
  },
]

export default function Resources() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-slate-800">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-rose-50">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
            <span className="inline-flex rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700">
              THE MATCHLY RESOURCE CENTER
            </span>

            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Knowledge for Better Dating.
              <span className="block bg-gradient-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
                Guidance for Stronger Relationships.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Every meaningful connection begins with understanding.
              Explore Matchly's collection of dating advice,
              relationship guidance, and personalized coaching
              resources designed to help you build healthier,
              more fulfilling connections.
            </p>

            <a
              href="#explore-resources"
              className="mt-10 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-rose-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200/50 transition hover:opacity-90"
            >
              Explore Our Resources
            </a>
          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-5xl px-6 py-20 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-rose-500">
            Your Journey Starts With Knowledge
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            A Little Guidance Can Make a Big Difference.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Dating and relationships are important parts of life,
            but navigating them does not always come naturally.
            Whether you are getting back into dating, looking for
            a meaningful connection, or working toward a healthier
            partnership, having the right information can help you
            make more intentional decisions.
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            Matchly brings helpful guidance and relationship
            education together in one place, giving you resources
            to support every stage of your journey.
          </p>
        </section>

        {/* Resource Cards */}
        <section
          id="explore-resources"
          className="bg-slate-50 px-6 py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Explore Matchly
              </span>

              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Resources to Help You Grow.
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Find guidance that meets you where you are in
                your dating and relationship journey.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource) => (
                <article
                  key={resource.number}
                  className="flex flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${resource.background}`}
                  >
                    <span
                      className={`bg-gradient-to-r ${resource.gradient} bg-clip-text text-3xl font-bold text-transparent`}
                    >
                      {resource.icon}
                    </span>
                  </div>

                  <span className="mt-7 text-xs font-bold tracking-widest text-slate-400">
                    {resource.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-slate-900">
                    {resource.title}
                  </h3>

                  <p className="mt-4 flex-1 leading-7 text-slate-600">
                    {resource.description}
                  </p>

                  <Link
                    href={resource.href}
                    className={`mt-8 inline-flex items-center font-semibold bg-gradient-to-r ${resource.gradient} bg-clip-text text-transparent`}
                  >
                    {resource.linkText}
                    <span className="ml-2 text-slate-500">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-600 to-rose-500 px-8 py-14 text-center text-white shadow-xl sm:px-14">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-4xl">
              Your Next Chapter Can Start With One Meaningful Step.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/90">
              Whether you are beginning your dating journey or
              building toward a lasting relationship, Matchly
              is here to help you approach connection with
              greater confidence, understanding, and purpose.
            </p>

            <Link
              href="/community/groups"
              className="mt-9 inline-flex rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Start Your Journey
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

