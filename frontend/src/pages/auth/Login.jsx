import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout.jsx";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    }));

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!emailPattern.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Password is required.";
    setErrors(next);
    setNotice("");
    if (Object.keys(next).length) return;
    const users = JSON.parse(localStorage.getItem("devtrack_users") || "[]");
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === form.email.trim().toLowerCase() &&
        item.password === form.password,
    );
    if (!user) {
      setNotice(
        "No matching account was found. Check your details or create an account.",
      );
      return;
    }
    localStorage.setItem(
      "devtrack_current_user",
      JSON.stringify({
        name: user.name,
        email: user.email,
        career: user.career,
      }),
    );
    if (form.remember) localStorage.setItem("devtrack_remember", "true");
    navigate("/dashboard");
  };

  return (
    <AuthLayout mode="login">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">
        Welcome back
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        Log in to your account
      </h1>
      <p className="mt-3 text-slate-600">
        Your next opportunity is one step closer.
      </p>
      <form
        className="mt-8 space-y-5"
        onSubmit={submit}
        noValidate
        aria-label="Login form"
      >
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          {errors.email && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1 text-sm text-red-600"
            >
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-sm font-semibold text-slate-700"
            >
              Password
            </label>
            <button
              type="button"
              className="text-sm font-semibold text-blue-900 hover:underline"
              onClick={() =>
                setNotice("Password reset is not connected in this prototype.")
              }
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={update}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-20 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <p
              id="login-password-error"
              role="alert"
              className="mt-1 text-sm text-red-600"
            >
              {errors.password}
            </p>
          )}
        </div>
        <label className="flex items-center gap-3 text-sm text-slate-600">
          <input
            name="remember"
            type="checkbox"
            checked={form.remember}
            onChange={update}
            className="size-4 rounded accent-blue-700"
          />
          Remember me
        </label>
        {notice && (
          <p
            role="status"
            className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800"
          >
            {notice}
          </p>
        )}
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Log in
        </button>
      </form>
    </AuthLayout>
  );
}
