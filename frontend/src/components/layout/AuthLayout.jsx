
import { Link } from "react-router-dom";

export default function AuthLayout({ children, mode = "login" }) {
  const isLogin = mode === "login";

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Auth Form Section */}
      <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-slate-900"
            aria-label="DevTrack home"
          >
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-xl bg-[#1769c2] text-white"
            >
              D
            </span>
            DevTrack
          </Link>

          <div className="mt-9">{children}</div>

          <p className="mt-7 text-center text-sm text-slate-500">
            {isLogin ? "New to DevTrack?" : "Already have an account?"}{" "}
            <Link
              to={isLogin ? "/register" : "/login"}
              className="font-bold text-[#1769c2] transition hover:text-[#124e91] hover:underline"
            >
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </div>
      </section>

      {/* Branding Section */}
      <aside
        className="relative hidden min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#124e91] to-[#1769c2] p-10 text-white sm:p-12 lg:flex lg:p-16"
        aria-label={isLogin ? "DevTrack introduction" : "DevTrack benefits"}
      >
        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-28 size-96 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 size-96 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative max-w-lg">
          <div className="mb-8 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100">
            ✦ {isLogin ? "Your career, organized" : "Make progress visible"}
          </div>

          <h2 className="text-4xl font-extrabold leading-tight xl:text-5xl">
            {isLogin ? (
              <>
                Track every application.{" "}
                <span className="text-blue-200">
                  Own your next move.
                </span>
              </>
            ) : (
              <>
                Your dream role starts with a{" "}
                <span className="text-blue-200">
                  clear plan.
                </span>
              </>
            )}
          </h2>

          <p className="mt-6 text-base leading-relaxed text-blue-100 sm:text-lg">
            {isLogin
              ? "Keep jobs, interviews, and offers in one clear workspace."
              : "Save opportunities, organize every stage, and never miss an interview follow-up."}
          </p>

          {isLogin ? (
            <div
              className="mt-12 grid grid-cols-3 gap-3"
              aria-label="Illustrative dashboard statistics"
            >
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">24</div>
                <div className="mt-2 text-xs text-blue-100">
                  Applications
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">06</div>
                <div className="mt-2 text-xs text-blue-100">
                  Interviews
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">02</div>
                <div className="mt-2 text-xs text-blue-100">
                  Offers
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-12 space-y-4">
              {[
                "Discover roles that match your skills",
                "Track applications in one pipeline",
                "Stay prepared for every interview",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 p-5 text-blue-50"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </main>
  );
}


import { Link } from "react-router-dom";

export default function AuthLayout({ children, mode = "login" }) {
  const isLogin = mode === "login";

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Auth Form Section */}
      <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-slate-900"
            aria-label="DevTrack home"
          >
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-xl bg-[#1769c2] text-white"
            >
              D
            </span>
            DevTrack
          </Link>

          <div className="mt-9">{children}</div>

          <p className="mt-7 text-center text-sm text-slate-500">
            {isLogin ? "New to DevTrack?" : "Already have an account?"}{" "}
            <Link
              to={isLogin ? "/register" : "/login"}
              className="font-bold text-[#1769c2] transition hover:text-[#124e91] hover:underline"
            >
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </div>
      </section>

      {/* Branding Section */}
      <aside
        className="relative hidden min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#124e91] to-[#1769c2] p-10 text-white sm:p-12 lg:flex lg:p-16"
        aria-label={isLogin ? "DevTrack introduction" : "DevTrack benefits"}
      >
        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-28 size-96 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 size-96 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative max-w-lg">
          <div className="mb-8 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100">
            ✦ {isLogin ? "Your career, organized" : "Make progress visible"}
          </div>

          <h2 className="text-4xl font-extrabold leading-tight xl:text-5xl">
            {isLogin ? (
              <>
                Track every application.{" "}
                <span className="text-blue-200">
                  Own your next move.
                </span>
              </>
            ) : (
              <>
                Your dream role starts with a{" "}
                <span className="text-blue-200">
                  clear plan.
                </span>
              </>
            )}
          </h2>

          <p className="mt-6 text-base leading-relaxed text-blue-100 sm:text-lg">
            {isLogin
              ? "Keep jobs, interviews, and offers in one clear workspace."
              : "Save opportunities, organize every stage, and never miss an interview follow-up."}
          </p>

          {isLogin ? (
            <div
              className="mt-12 grid grid-cols-3 gap-3"
              aria-label="Illustrative dashboard statistics"
            >
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">24</div>
                <div className="mt-2 text-xs text-blue-100">
                  Applications
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">06</div>
                <div className="mt-2 text-xs text-blue-100">
                  Interviews
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-5">
                <div className="text-2xl font-bold sm:text-3xl">02</div>
                <div className="mt-2 text-xs text-blue-100">
                  Offers
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-12 space-y-4">
              {[
                "Discover roles that match your skills",
                "Track applications in one pipeline",
                "Stay prepared for every interview",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 p-5 text-blue-50"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </main>
  );
}

