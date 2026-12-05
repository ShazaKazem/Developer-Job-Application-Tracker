import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout.jsx";

const initial = {
  name: "",
  email: "",
  career: "",
  password: "",
  confirmPassword: "",
  terms: false,
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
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
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!emailPattern.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!form.career) next.career = "Select your career status.";
    if (form.password.length < 8)
      next.password = "Password must contain at least 8 characters.";
    if (form.confirmPassword !== form.password)
      next.confirmPassword = "Passwords do not match.";
    if (!form.terms) next.terms = "You must agree before creating an account.";
    setErrors(next);
    setNotice("");
    if (Object.keys(next).length) return;
    const users = JSON.parse(localStorage.getItem("devtrack_users") || "[]");
    if (
      users.some(
        (user) => user.email.toLowerCase() === form.email.trim().toLowerCase(),
      )
    ) {
      setNotice("An account with this email already exists.");
      return;
    }
    const user = {
      name: form.name.trim(),
      email: form.email.trim(),
      career: form.career,
      password: form.password,
    };
    localStorage.setItem("devtrack_users", JSON.stringify([...users, user]));
    localStorage.setItem(
      "devtrack_current_user",
      JSON.stringify({
        name: user.name,
        email: user.email,
        career: user.career,
      }),
    );
    navigate("/settings", { replace: true });
  };
  return (
    <AuthLayout mode="register">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">
        Get started for free
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        Create your account
      </h1>
      <p className="mt-3 text-slate-600">
        A better way to manage your job search.
      </p>
      <form
        className="mt-7 space-y-4"
        onSubmit={submit}
        noValidate
        aria-label="Registration form"
      >
        <div>
          <label
            htmlFor="register-name"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Full name
          </label>
          <input
            id="register-name"
            name="name"
            value={form.name}
            onChange={update}
            autoComplete="name"
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="register-email"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Email address
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="register-career"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Career status
          </label>
          <select
            id="register-career"
            name="career"
            value={form.career}
            onChange={update}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Select your status</option>
            <option>Computer Science Student</option>
            <option>Fresh Graduate</option>
            <option>Junior Developer</option>
            <option>Experienced Developer</option>
          </select>
          {errors.career && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.career}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="register-password"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={update}
              autoComplete="new-password"
              placeholder="Create a password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-20 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              aria-describedby="password-hint"
              aria-invalid={Boolean(errors.password)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <p id="password-hint" className="mt-1 text-xs text-slate-500">
            Use at least 8 characters.
          </p>
          {errors.password && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.password}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="register-confirm"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Confirm password
          </label>
          <input
            id="register-confirm"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={update}
            autoComplete="new-password"
            placeholder="Repeat your password"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            aria-invalid={Boolean(errors.confirmPassword)}
          />
          {errors.confirmPassword && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.confirmPassword}
            </p>
          )}
        </div>
        <div>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
            <input
              name="terms"
              type="checkbox"
              checked={form.terms}
              onChange={update}
              className="mt-1 size-4 shrink-0 accent-blue-700"
            />
            I agree to the{" "}
            <span className="font-semibold text-blue-900">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="font-semibold text-blue-900">Privacy Policy</span>.
          </label>
          {errors.terms && (
            <p role="alert" className="mt-1 text-sm text-red-600">
              {errors.terms}
            </p>
          )}
        </div>
        {notice && (
          <p
            role="alert"
            className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800"
          >
            {notice}
          </p>
        )}
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Create account
        </button>
      </form>
    </AuthLayout>
  );
}
