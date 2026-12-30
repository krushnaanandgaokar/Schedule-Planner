import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Schedule Planner" },
      { name: "description", content: "Welcome back! Login to manage your daily schedule." },
      { property: "og:title", content: "Login — Schedule Planner" },
      { property: "og:description", content: "Login to manage your daily schedule." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const isLogin = mode === "login";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    navigate({ to: "/dashboard" });
  }

  const fieldClass =
    "flex items-center gap-3 rounded-xl border border-input bg-card px-4 py-3 focus-within:border-primary focus-within:ring-3 focus-within:ring-ring/25";

  return (
    <div className="min-h-screen bg-background bg-blobs">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" aria-label="Schedule Planner home">
          <Logo />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
        >
          Back to Home <ArrowLeft className="size-4 text-primary" />
        </Link>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:py-14">
        <section>
          <p className="inline-flex rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-primary">
            Welcome to Schedule Planner
          </p>
          <h1 className="mt-5 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Welcome Back!
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">Login to manage your daily schedule.</p>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 font-semibold text-foreground">
            {["Plan", "Track", "Remind"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-5 text-primary" /> {t}
              </li>
            ))}
          </ul>
          <div
            className="mt-12 hidden size-36 items-center justify-center rounded-[2.5rem] bg-accent text-primary lg:flex"
            aria-hidden="true"
          >
            <CalendarClock className="size-16" strokeWidth={1.5} />
          </div>
        </section>

        <section className="mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="grid grid-cols-2 rounded-xl bg-muted p-0" role="tablist">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={
                  mode === m
                    ? "rounded-xl bg-primary py-3 font-bold text-primary-foreground shadow-cta"
                    : "rounded-xl py-3 font-semibold text-muted-foreground hover:text-foreground"
                }
              >
                {m === "login" ? "Login" : "Sign Up"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <label className={fieldClass}>
              <Mail className="size-5 shrink-0 text-muted-foreground" />
              <span className="sr-only">Email address</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground"
              />
            </label>
            <div className={fieldClass}>
              <Lock className="size-5 shrink-0 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                aria-label="Password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder="Enter your password"
                className="min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-muted-foreground hover:text-primary"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1 text-sm">
              <label className="inline-flex items-center gap-2 font-medium text-foreground">
                <Checkbox className="rounded-[5px]" /> Remember me
              </label>
              <button
                type="button"
                onClick={() => toast("Password reset isn't available yet.")}
                className="font-bold text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-lg font-bold text-primary-foreground shadow-cta transition-colors hover:bg-primary/90"
            >
              {isLogin ? "Login" : "Sign Up"} <ArrowRight className="size-5" />
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-sm font-medium text-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => setMode(isLogin ? "signup" : "login")}
              className="font-bold text-primary hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>

          <ul className="mt-7 grid grid-cols-3 divide-x divide-border border-t border-border pt-5 text-xs font-medium text-muted-foreground">
            {[
              { icon: ShieldCheck, label: "Secure" },
              { icon: Lock, label: "Private" },
              { icon: Zap, label: "Fast Access" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center justify-center gap-1.5">
                <Icon className="size-4" /> {label}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
