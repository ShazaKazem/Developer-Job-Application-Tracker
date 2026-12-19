import { Link } from 'react-router-dom';

const features = [
  {
    icon: '📋',
    title: 'Track Applications',
    description:
      'Keep all your job applications organized and know exactly where you stand with every company.',
    color: 'bg-indigo-50',
  },
  {
    icon: '🎯',
    title: 'Manage Interviews',
    description:
      'Keep track of upcoming interviews and important application updates in one convenient place.',
    color: 'bg-purple-50',
  },
  {
    icon: '📈',
    title: 'Monitor Your Progress',
    description:
      'Understand your job search progress with a clear overview of applications, interviews, and offers.',
    color: 'bg-green-50',
  },
];

const steps = [
  {
    number: '01',
    title: 'Discover opportunities',
    description:
      'Find interesting roles and save the opportunities that match your career goals.',
  },
  {
    number: '02',
    title: 'Track every application',
    description:
      'Record your applications and follow their progress through each hiring stage.',
  },
  {
    number: '03',
    title: 'Move your career forward',
    description:
      'Stay organized, prepare for interviews, and focus on your next career opportunity.',
  },
];

function DashboardPreview() {
  const bars = [30, 48, 38, 68, 55, 85, 70, 100];

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      <div className="absolute -right-8 -top-8 size-40 rounded-full bg-indigo-200 opacity-40 blur-3xl" />
      <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-purple-200 opacity-40 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-100/70">
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-4 sm:px-5">
          <span className="size-2.5 rounded-full bg-rose-300" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-green-300" />
          <div className="ml-3 flex-1 rounded-lg bg-slate-50 px-3 py-2 text-center text-xs text-slate-400">
            devtrack.app/dashboard
          </div>
        </div>

        <div className="flex min-h-80 sm:min-h-96">
          <aside
            className="hidden w-16 shrink-0 flex-col items-center gap-7 bg-slate-900 py-6 sm:flex lg:w-20"
            aria-label="Dashboard preview navigation"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-[#1769c2] text-lg font-bold text-white">
              ↗
            </span>
            <div className="flex flex-col gap-5">
              <span className="h-2 w-9 rounded-full bg-indigo-400" />
              {Array.from({ length: 4 }).map((_, index) => (
                <span key={index} className="h-2 w-9 rounded-full bg-slate-700" />
              ))}
            </div>
          </aside>

          <div className="min-w-0 flex-1 bg-slate-50 p-3 sm:p-5 lg:p-7">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 sm:text-[10px]">
                  Monday, October 26
                </p>
                <h2 className="mt-2 font-['Manrope'] text-sm font-extrabold text-slate-900 sm:text-xl">
                  Good morning, Alex
                </h2>
              </div>
              <Link
                to="/dashboard"
                className="shrink-0 rounded-lg bg-[#1769c2] px-2 py-2 text-[9px] font-bold text-white transition hover:bg-[#124e91] sm:px-3 sm:text-xs"
              >
                + Add application
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { icon: '📋', value: '24', label: 'Applications', color: 'bg-blue-50' },
                { icon: '🎯', value: '6', label: 'Interviews', color: 'bg-purple-50' },
                { icon: '🏆', value: '2', label: 'Offers', color: 'bg-green-50' },
              ].map((stat) => (
                <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-2 sm:p-4">
                  <div className={`mb-2 grid size-7 place-items-center rounded-lg ${stat.color} text-sm sm:mb-3`}>
                    {stat.icon}
                  </div>
                  <p className="font-['Manrope'] text-lg font-extrabold sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[9px] text-slate-500 sm:text-xs">{stat.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
              <section className="rounded-xl border border-slate-200 bg-white p-3 sm:col-span-3 sm:p-4">
                <h3 className="text-xs font-bold text-slate-800 sm:text-sm">Application activity</h3>
                <p className="mt-1 text-[10px] text-slate-400">Your progress over time</p>
                <div
                  className="mt-5 flex h-24 items-end justify-between gap-2 border-b border-slate-100 px-1 sm:h-28"
                  role="img"
                  aria-label="Illustrative application activity chart"
                >
                  {bars.map((height, index) => (
                    <div
                      key={index}
                      className={`w-full rounded-t-sm ${index === 7 ? 'bg-indigo-600' : index === 3 || index === 5 ? 'bg-indigo-300' : 'bg-indigo-200'}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[9px] text-slate-400">
                  <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
                </div>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-3 sm:col-span-2 sm:p-4">
                <h3 className="text-xs font-bold text-slate-800 sm:text-sm">Upcoming interviews</h3>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">N</span>
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold text-slate-800 sm:text-xs">Nova Systems</p>
                      <p className="mt-1 text-[9px] text-slate-400">Today · 2:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-purple-50 text-xs font-bold text-purple-600">P</span>
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold text-slate-800 sm:text-xs">Pixel Labs</p>
                      <p className="mt-1 text-[9px] text-slate-400">Thu · 10:30 AM</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 right-2 flex max-w-[230px] items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-xl sm:-right-4 sm:p-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green-100 text-lg font-bold text-green-600">✓</span>
        <div>
          <p className="text-xs font-bold text-slate-900">Application updated</p>
          <p className="mt-1 text-[10px] text-slate-500">Moved to Interviewing</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10" aria-label="Main navigation">
          <a href="#home" className="flex shrink-0 items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-[#1769c2] text-xl font-bold text-white shadow-lg shadow-indigo-200">D</span>
            <span className="font-['Manrope'] text-xl font-extrabold tracking-tight sm:text-2xl">DevTrack</span>
          </a>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            <a href="#home" className="text-sm font-semibold text-[#1769c2]">Home</a>
            <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-[#1769c2]">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-[#1769c2]">How it works</a>
            <a href="#about" className="text-sm font-medium text-slate-600 transition hover:text-[#1769c2]">About</a>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link to="/login" className="hidden text-sm font-semibold text-slate-700 transition hover:text-[#1769c2] sm:inline-block">Log in</Link>
            <Link to="/register" className="rounded-xl bg-[#1769c2] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-[#124e91] sm:px-5">Get started free</Link>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-indigo-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-24">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2">
                <span className="text-[#1769c2]">✦</span>
                <span className="text-xs font-bold text-[#1769c2] sm:text-sm">Your job search, finally organized</span>
              </div>
              <h1 className="font-['Manrope'] text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl">
                Your career<br />journey,<br /><span className="text-[#1769c2]">organized.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover opportunities, track every application, and turn your job search into your next career move. Everything you need, all in one place.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/register" className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1769c2] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-[#124e91]">
                  Get started free <span aria-hidden="true">→</span>
                </Link>
                <a href="#features" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-indigo-200 hover:bg-indigo-50">Explore features</a>
              </div>
              <div className="mt-9 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-indigo-100 text-xs font-bold text-indigo-700">J</span>
                  <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-amber-100 text-xs font-bold text-amber-700">A</span>
                  <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-green-100 text-xs font-bold text-green-700">M</span>
                </div>
                <p className="text-sm text-slate-500">Built for ambitious job seekers</p>
              </div>
            </div>
            <DashboardPreview />
          </div>
        </section>

        <section id="features" className="bg-white px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#1769c2]">Everything in one place</span>
              <h2 className="mt-4 font-['Manrope'] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Make your job search simpler</h2>
              <p className="mt-4 leading-7 text-slate-500">Spend less time organizing applications and more time preparing for your next opportunity.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article key={feature.title} className="rounded-2xl border border-slate-100 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50">
                  <span className={`grid size-12 place-items-center rounded-xl ${feature.color} text-2xl`}>{feature.icon}</span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-gray-50 px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Your next opportunity starts here</h2>
              <p className="mt-4 leading-7 text-slate-500">Three simple steps to take control of your job search.</p>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {steps.map((step) => (
                <article key={step.number} className="text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#1769c2] font-['Manrope'] text-xl font-extrabold text-white shadow-lg shadow-indigo-200">{step.number}</span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#1769c2] px-6 py-12 text-center shadow-xl shadow-indigo-100 sm:px-12 sm:py-16">
            <h2 className="font-['Manrope'] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Ready to organize your career?</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">Start managing your applications, tracking your progress, and preparing for your next opportunity with DevTrack.</p>
            <Link to="/register" className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
              Get started for free <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-[#1769c2] text-sm font-bold text-white">D</span>
            <span className="font-['Manrope'] font-extrabold text-slate-900">DevTrack</span>
          </a>
          <p className="text-sm text-slate-500">© 2026 DevTrack. Built for your next career move.</p>
          <a href="#home" className="text-sm font-semibold text-[#1769c2] transition hover:text-[#1769c2]-dark">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
 