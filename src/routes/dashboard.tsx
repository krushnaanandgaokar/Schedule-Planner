import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Dumbbell,
  Home,
  LogOut,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Utensils,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  computeProgress,
  useActivities,
  type Activity,
  type ActivityIcon,
  type ActivityInput,
} from "@/lib/activities";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Schedule Planner" },
      { name: "description", content: "Your daily timeline and today's progress at a glance." },
      { property: "og:title", content: "Dashboard — Schedule Planner" },
      { property: "og:description", content: "Your daily timeline and today's progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const icons: Record<ActivityIcon, typeof Dumbbell> = {
  gym: Dumbbell,
  study: BookOpen,
  lunch: Utensils,
  other: Sparkles,
};

function Dashboard() {
  const { activities, toggleActivity, updateActivity, deleteActivity } = useActivities();
  const [editing, setEditing] = useState<Activity | null>(null);
  const [deleting, setDeleting] = useState<Activity | null>(null);
  const { total, completed, upcoming, percent } = computeProgress(activities);
  const [showAll, setShowAll] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    );
  }, []);

  const visible = showAll ? activities : activities.slice(0, 3);

  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="flex items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar px-5 py-4 md:flex-col md:items-stretch md:justify-start md:border-r md:border-b-0 md:py-6">
        <Link to="/" aria-label="Schedule Planner home">
          <Logo />
        </Link>
        <nav className="flex gap-1 md:mt-8 md:flex-col md:gap-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 rounded-xl bg-primary px-3 py-2.5 text-sm font-bold text-primary-foreground shadow-cta md:px-4"
          >
            <Home className="size-5" /> <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link
            to="/reminders"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-sidebar-accent hover:text-primary md:px-4"
          >
            <Bell className="size-5" /> <span className="hidden sm:inline">Reminders</span>
          </Link>
        </nav>
        <Link
          to="/login"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground hover:text-primary md:mt-auto md:px-4"
        >
          <LogOut className="size-5" /> <span className="hidden sm:inline">Logout</span>
        </Link>
      </aside>

      <main className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Good Morning, Krushna! 👋
            </h1>
            <p className="mt-1 text-muted-foreground">Plan your day, stay productive!</p>
          </div>
          <p className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground">
            <CalendarDays className="size-4 text-primary" /> {today}
          </p>
        </header>

        <section className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_1fr_1fr_auto] lg:items-stretch">
          <div className="flex items-center gap-5 rounded-2xl border border-border bg-card p-5 shadow-soft sm:col-span-2 lg:col-span-1">
            <ProgressRing percent={percent} />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold text-foreground">Today's Progress</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {completed} of {total} completed
              </p>
              <div className="mt-3 h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-accent p-5">
            <CheckCircle2 className="size-7 text-primary" />
            <p className="mt-3 text-sm font-semibold text-foreground">Completed</p>
            <p className="font-display text-3xl font-semibold text-foreground">{completed}</p>
            <p className="text-sm text-muted-foreground">Tasks done</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <Clock className="size-7 text-primary" />
            <p className="mt-3 text-sm font-semibold text-foreground">Upcoming</p>
            <p className="font-display text-3xl font-semibold text-foreground">{upcoming}</p>
            <p className="text-sm text-muted-foreground">Tasks left</p>
          </div>

          <div className="flex items-center sm:col-span-2 lg:col-span-1">
            <AddActivityDialog />
          </div>
        </section>

        <section className="mt-9">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Your Daily Timeline</h2>
            {activities.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                {showAll ? "Show Less" : "View All"} <ArrowRight className="size-4" />
              </button>
            )}
          </div>

          <ul
            hidden={activities.length === 0}
            className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card px-4 shadow-soft sm:px-5"
          >
            {visible.map((a) => {
              const Icon = icons[a.icon];
              return (
                <li
                  key={a.id}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4 sm:gap-5"
                >
                  <button
                    type="button"
                    onClick={() => toggleActivity(a.id)}
                    aria-label={`Mark ${a.title} as ${a.done ? "pending" : "completed"}`}
                    className="rounded-full focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {a.done ? (
                      <CheckCircle2 className="size-6 fill-primary text-primary-foreground" />
                    ) : (
                      <Circle className="size-6 text-muted-foreground/40" />
                    )}
                  </button>
                  <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                    <span className="text-sm text-muted-foreground sm:w-32 sm:shrink-0">
                      {a.start} – {a.end}
                    </span>
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span className="truncate text-lg font-semibold text-foreground">
                        {a.title}
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                    {a.done ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-primary">
                        Completed <Check className="size-4" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm font-semibold text-muted-foreground">
                        <Circle className="size-3.5" /> Pending
                      </span>
                    )}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditing(a)}
                        aria-label={`Edit ${a.title}`}
                        className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-primary focus-visible:ring-3 focus-visible:ring-ring"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(a)}
                        aria-label={`Delete ${a.title}`}
                        className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:ring-3 focus-visible:ring-ring"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {activities.length === 0 && (
            <p className="mt-4 rounded-2xl border border-dashed border-border px-5 py-8 text-center text-muted-foreground">
              No activities yet. Add one to start your day.
            </p>
          )}
        </section>

        <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
          <DialogContent className="rounded-3xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-display text-xl">Edit Activity</DialogTitle>
              <DialogDescription>Change the name or time of this activity.</DialogDescription>
            </DialogHeader>
            {editing && (
              <ActivityForm
                key={editing.id}
                defaults={editing}
                submitLabel="Save Changes"
                onSave={(input) => {
                  updateActivity(editing.id, input);
                  toast.success(`${input.title} updated`);
                  setEditing(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>

        <AlertDialog open={deleting !== null} onOpenChange={(o) => !o && setDeleting(null)}>
          <AlertDialogContent className="rounded-3xl sm:max-w-md">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-display text-xl">Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                {deleting ? `"${deleting.title}" will be removed from your day.` : ""}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-full">Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => {
                  if (!deleting) return;
                  deleteActivity(deleting.id);
                  toast.success(`${deleting.title} deleted`);
                  setDeleting(null);
                }}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div
      className="relative size-28 shrink-0"
      role="img"
      aria-label={`${percent}% of today's activities completed`}
    >
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="10" className="stroke-accent" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * percent) / 100}
          className="stroke-primary transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-semibold text-foreground">
        {percent}%
      </span>
    </div>
  );
}

function ActivityForm({
  defaults,
  submitLabel,
  onSave,
}: {
  defaults?: ActivityInput;
  submitLabel: string;
  onSave: (input: ActivityInput) => void;
}) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const start = String(form.get("start") ?? "");
    const end = String(form.get("end") ?? "");
    if (!title || !start || !end) return;
    if (end <= start) {
      toast.error("End time must be after start time.");
      return;
    }
    onSave({ title, start, end });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Activity name</Label>
        <Input
          id="title"
          name="title"
          required
          maxLength={40}
          placeholder="e.g. Reading"
          defaultValue={defaults?.title ?? ""}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="start">Start time</Label>
          <Input
            id="start"
            name="start"
            type="time"
            required
            defaultValue={defaults?.start ?? "16:00"}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end">End time</Label>
          <Input id="end" name="end" type="time" required defaultValue={defaults?.end ?? "17:00"} />
        </div>
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-primary py-3 font-bold text-primary-foreground shadow-cta hover:bg-primary/90"
      >
        {submitLabel}
      </button>
    </form>
  );
}

function AddActivityDialog() {
  const { addActivity } = useActivities();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold whitespace-nowrap text-primary-foreground shadow-cta transition-transform hover:-translate-y-0.5"
        >
          <Plus className="size-5" /> Add Activity
        </button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Add Activity</DialogTitle>
          <DialogDescription>Add something new to today's timeline.</DialogDescription>
        </DialogHeader>
        <ActivityForm
          submitLabel="Save Activity"
          onSave={(input) => {
            addActivity(input);
            toast.success(`${input.title} added to your day`);
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
