
import { useState, type FormEvent } from "react";
import { User, Mail, Lock, Building2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();

  const { signup } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    const form = new FormData(e.currentTarget);

    const name = (form.get("name") as string).trim();
    const email = (form.get("email") as string).trim();
    const password = form.get("password") as string;
    const confirmPassword = form.get("confirmPassword") as string;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await signup({
        name,
        email,
        password,
      });

      navigate("/dashboard", { replace: true });

    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
        "Unable to create account. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building your company's intelligent knowledge workspace."
      footerText="Already have an account?"
      footerLink="Sign in"
      footerPath="/login"
    >
      <form onSubmit={handleSignup} className="space-y-4">

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full name
          </label>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <User size={18} className="text-slate-400" />

            <input
              name="name"
              required
              minLength={2}
              placeholder="Your full name"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Company name
          </label>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <Building2 size={18} className="text-slate-400" />

            <input
              name="company"
              placeholder="Your company"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Work email
          </label>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <Mail size={18} className="text-slate-400" />

            <input
              name="email"
              type="email"
              required
              placeholder="name@company.com"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <Lock size={18} className="text-slate-400" />

            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              placeholder="Minimum 8 characters"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-emerald-700"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Confirm password
          </label>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <Lock size={18} className="text-slate-400" />

            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              required
              placeholder="Re-enter your password"
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        <label className="flex items-start gap-2 text-xs leading-5 text-slate-500">
          <input
            type="checkbox"
            required
            className="mt-1 accent-emerald-600"
          />
          I agree to the Terms of Service and Privacy Policy.
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Account"}

          {!loading && <ArrowRight size={17} />}
        </button>

      </form>
    </AuthLayout>
  );
}
