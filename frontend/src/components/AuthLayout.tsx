
import type { ReactNode } from "react";
import { BrainCircuit, ShieldCheck, FileText, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  footerText: string;
  footerLink: string;
  footerPath: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  footerText,
  footerLink,
  footerPath,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8FBF9] lg:grid lg:grid-cols-2">

      {/* Left branding section */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#064E3B] to-[#059669] p-12 text-white">

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <BrainCircuit size={30} />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              Enterprise Knowledge
            </h1>
            <p className="text-sm text-emerald-100">
              Intelligence Platform
            </p>
          </div>
        </Link>

        <div className="mx-auto max-w-lg">
          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
            <Sparkles size={42} />
          </div>

          <h2 className="text-4xl font-bold leading-tight">
            Your company knowledge.
            <span className="block text-emerald-200">
              One intelligent workspace.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-emerald-50/80">
            Upload documents, ask questions and discover
            accurate answers powered by AI.
          </p>

          <div className="mt-10 space-y-5">
            {[
              [FileText, "Search across company documents"],
              [ShieldCheck, "Secure and isolated workspaces"],
              [BrainCircuit, "AI answers with source citations"],
            ].map(([Icon, text], index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="rounded-xl bg-white/15 p-3">
                  <Icon size={20} />
                </div>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-emerald-100/70">
          © 2026 Enterprise Knowledge Intelligence.
          All rights reserved.
        </p>
      </div>

      {/* Right form section */}
      <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-10">

        <div className="mb-10 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-emerald-600 p-2 text-white">
              <BrainCircuit size={24} />
            </div>
            <span className="font-bold text-[#064E3B]">
              Enterprise KI
            </span>
          </Link>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="mb-4 inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <Sparkles size={14} className="mr-2" />
              AI-Powered Knowledge Platform
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#14251F] sm:text-4xl">
              {title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {subtitle}
            </p>
          </div>

          {children}

          <p className="mt-8 text-center text-sm text-slate-500">
            {footerText}{" "}
            <Link
              to={footerPath}
              className="font-bold text-emerald-700 hover:text-emerald-800"
            >
              {footerLink}
            </Link>
          </p>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={15} />
            Your data stays private and secure
          </div>
        </div>
      </div>
    </div>
  );
}
