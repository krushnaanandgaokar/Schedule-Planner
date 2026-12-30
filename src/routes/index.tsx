import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Heart,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Schedule Planner — Make Your Day More Organized" },
      {
        name: "description",
        content:
          "Schedule Planner helps you plan your daily activities, manage your time and track your progress easily.",
      },
      { property: "og:title", content: "Schedule Planner — Make Your Day More Organized" },
      {
        property: "og:description",
        content: "Plan your day, track progress and never miss an important task.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Zap, title: "Plan Your Day", text: "Set your tasks easily" },
  { icon: BarChart3, title: "Track Progress", text: "See your achievements" },
  { icon: Bell, title: "Get Reminders", text: "Never miss important tasks" },
  { icon: Heart, title: "Stay Productive", text: "Achieve more every day" },
];

const heroTasks = [
  { title: "Gym", time: "09:00", done: true },
  { title: "Study", time: "10:00", done: true },
  { title: "Lunch", time: "13:00", done: false },
];

// December 2026 starts on a Tuesday.
const calendarCells = [
  { d: 29, out: true },
  { d: 30, out: true },
  ...Array.from({ length: 31 }, (_, i) => ({ d: i + 1, out: false })),
  { d: 1, out: true },
  { d: 2, out: true },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background bg-blobs">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link to="/" aria-label="Schedule Planner home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="hidden rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-primary md:block"
          >
            Home
          </Link>
          <a
            href="#features"
            className="hidden rounded-lg px-3 py-1.5 text-sm font-semibold text-foreground hover:text-primary md:block"
          >
            Features
          </a>
          <Link
            to="/login"
            className="rounded-full border border-foreground/70 px-5 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Log in
          </Link>
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Get Started <ArrowRight className="size-4" />
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <section className="grid items-center gap-12 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-primary">
              <Check className="size-4" /> Plan • Organize • Achieve
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
              Make Your Day
              <span className="relative block w-fit text-primary">
                More Organized.
                <svg
                  viewBox="0 0 300 12"
                  className="absolute -bottom-3 left-1/4 w-2/3 text-primary"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C80 2 200 2 298 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-8 max-w-md text-lg text-muted-foreground">
              Schedule Planner helps you plan your daily activities, manage your time and track
              your progress easily.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-cta transition-transform hover:-translate-y-0.5"
              >
                Get Started <ArrowRight className="size-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center rounded-full border border-foreground/70 px-7 py-3.5 font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Login
              </Link>
            </div>
          </div>

          <HeroVisual />
        </section>

        <section
          id="features"
          className="grid scroll-mt-8 grid-cols-2 gap-y-8 pt-6 lg:grid-cols-4 lg:divide-x lg:divide-border"
        >
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-center px-4 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-accent text-primary">
                <Icon className="size-7" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md pb-28 sm:pb-24" aria-hidden="true">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:w-[78%]">
        <div className="flex items-center justify-between">
          <p className="font-display font-semibold text-foreground">December 2026</p>
          <ChevronRight className="size-4 text-muted-foreground" />
        </div>
        <div className="mt-4 grid grid-cols-7 gap-y-2 text-center text-xs">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i} className="font-semibold text-muted-foreground">
              {d}
            </span>
          ))}
          {calendarCells.map((c, i) => (
            <span
              key={i}
              className={
                c.out
                  ? "py-1 text-muted-foreground/50"
                  : c.d === 29
                    ? "mx-auto flex size-6 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground"
                    : "py-1 font-semibold text-foreground"
              }
            >
              {c.d}
            </span>
          ))}
        </div>
      </div>

      <span className="absolute -top-4 right-10 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold shadow-soft">
        <Clock className="size-4 text-primary" /> On Time
      </span>
      <span className="absolute top-10 right-0 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold shadow-soft">
        <CheckCircle2 className="size-4 text-primary" /> 3 Tasks Done
      </span>

      <div className="absolute right-0 bottom-0 w-56 rounded-2xl border border-border bg-card p-4 shadow-soft">
        <ul className="space-y-3">
          {heroTasks.map((t) => (
            <li key={t.title} className="flex items-center gap-3 text-sm">
              {t.done ? (
                <CheckCircle2 className="size-5 fill-primary text-primary-foreground" />
              ) : (
                <Circle className="size-5 text-muted-foreground/50" />
              )}
              <span className="font-semibold text-foreground">{t.title}</span>
              <span className="ml-auto text-muted-foreground">{t.time}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-border pt-3">
          <p className="text-xs font-semibold text-foreground">Today's Progress</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-muted">
              <div className="h-full w-[60%] rounded-full bg-primary" />
            </div>
            <span className="text-xs text-muted-foreground">60%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
