import { Link } from 'react-router-dom';

export default function AuthLayout({ children, mode = 'login' }) {
  const isLogin = mode === 'login';
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <Link to="/login" className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-blue-900" aria-label="DevTrack home">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-blue-700 text-white">D</span>DevTrack
          </Link>
          <div className="mt-9">{children}</div>
          <p className="mt-7 text-center text-sm text-slate-600">
            {isLogin ? 'New to DevTrack?' : 'Already have an account?'}{' '}
            <Link to={isLogin ? '/register' : '/login'} className="font-bold text-blue-900 hover:underline">
              {isLogin ? 'Create an account' : 'Log in'}
            </Link>
          </p>
        </div>
      </section>
      <aside className="relative hidden min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-700 to-sky-400 p-16 text-white lg:flex" aria-label={isLogin ? 'DevTrack introduction' : 'DevTrack benefits'}>
        <div aria-hidden="true" className="absolute -right-28 -top-28 size-96 rounded-full border border-white/20" />
        <div className="relative max-w-lg">
          <div className="mb-8 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm">✦ {isLogin ? 'Your career, organized' : 'Make progress visible'}</div>
          <h2 className="text-5xl font-extrabold leading-tight">{isLogin ? <>Track every application. <span className="text-sky-200">Own your next move.</span></> : <>Your dream role starts with a <span className="text-sky-200">clear plan.</span></>}</h2>
          <p className="mt-6 text-lg leading-relaxed text-sky-100">{isLogin ? 'Keep jobs, interviews, and offers in one clear workspace.' : 'Save opportunities, organize every stage, and never miss an interview follow-up.'}</p>
          {isLogin ? <div className="mt-12 grid grid-cols-3 gap-3" aria-label="Illustrative dashboard statistics"><div className="rounded-2xl bg-white/15 p-5"><div className="text-3xl font-bold">24</div><div className="mt-2 text-xs text-sky-100">Applications</div></div><div className="rounded-2xl bg-white/15 p-5"><div className="text-3xl font-bold">06</div><div className="mt-2 text-xs text-sky-100">Interviews</div></div><div className="rounded-2xl bg-white/15 p-5"><div className="text-3xl font-bold">02</div><div className="mt-2 text-xs text-sky-100">Offers</div></div></div> : <div className="mt-12 space-y-4">{['Discover roles that match your skills','Track applications in one pipeline','Stay prepared for every interview'].map((item) => <div key={item} className="rounded-2xl border border-white/20 bg-white/10 p-5">✓ {item}</div>)}</div>}
        </div>
      </aside>
    </main>
  );
}
