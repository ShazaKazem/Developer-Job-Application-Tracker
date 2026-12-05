import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-white to-indigo-50 px-5 py-16">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-8 grid size-16 place-items-center rounded-2xl bg-[#1769c2] text-2xl font-extrabold text-white shadow-lg shadow-indigo-200">
          D
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#1769c2]">
          Page not found
        </p>
        <h1 className="mt-4 font-['Manrope'] text-7xl font-extrabold tracking-tight text-slate-900 sm:text-8xl">
          404
        </h1>
        <h2 className="mt-5 text-2xl font-bold text-slate-800 sm:text-3xl">
          Oops! We can&apos;t find that page.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
          The page you are looking for may have been moved, deleted, or the link may be incorrect.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#1769c2] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-[#124e91]"
          >
            Back to homepage
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50"
          >
            Go back
          </button>
        </div>

        <p className="mt-12 text-sm font-semibold text-slate-400">DevTrack · Organize your career journey</p>
      </div>
    </main>
  );
}
