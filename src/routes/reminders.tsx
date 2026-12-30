import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, BellRing, CheckCircle2, Clock, Mail, MessageSquare } from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useActivities } from "@/lib/activities";
import { BEFORE_OPTIONS, reminderClock, useReminders } from "@/lib/reminders";

export const Route = createFileRoute("/reminders")({
  head: () => ({
    meta: [
      { title: "Task Reminders — Schedule Planner" },
      { name: "description", content: "Get notified before your scheduled tasks." },
      { property: "og:title", content: "Task Reminders — Schedule Planner" },
      { property: "og:description", content: "Get notified before your scheduled tasks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reminders,
});

const channels = [
  { key: "push", label: "Push Notification", icon: Bell },
  { key: "email", label: "Email Reminder", icon: Mail },
  { key: "inApp", label: "In-App Alert", icon: MessageSquare },
] as const;

function Reminders() {
  const { activities } = useActivities();
  const {
    task,
    selectTask,
    before,
    setBefore,
    enabled,
    setEnabled,
    channels: on,
    setChannel,
    status,
    askPushPermission,
  } = useReminders();
  const remindAt = task ? reminderClock(task.start, before) : null;
  const badge =
    status === "sent"
      ? "Sent"
      : status === "passed"
        ? "Time passed"
        : status === "off"
          ? "Off"
          : `In ${before} min`;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/dashboard" aria-label="Back to dashboard">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <Bell className="size-6 text-foreground" aria-hidden="true" />
            <span
              className="flex size-10 items-center justify-center rounded-full bg-primary font-display font-semibold text-primary-foreground"
              aria-label="Krushna"
            >
              K
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-7 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
              <Bell className="size-7" />
            </span>
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                Task Reminders
              </h1>
              <p className="mt-1 text-muted-foreground">
                Get notified before your scheduled tasks.
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-3 font-semibold text-foreground">
            Enable Notifications
            <Switch checked={enabled} onCheckedChange={setEnabled} />
          </label>
        </div>

        <div className="mt-7 grid items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Upcoming Reminder</h2>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                View All <ArrowRight className="size-4" />
              </Link>
            </div>
            <p className="mt-4 mb-2 text-sm font-medium text-muted-foreground">Remind me about</p>
            {activities.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border px-4 py-3 text-muted-foreground">
                No tasks yet. Add one on the Dashboard first.
              </p>
            ) : (
              <Select
                value={task?.id ?? ""}
                onValueChange={(id) => {
                  selectTask(id);
                  if (on.push) askPushPermission();
                }}
              >
                <SelectTrigger
                  className="h-11 w-full rounded-xl font-semibold"
                  aria-label="Remind me about"
                >
                  <SelectValue placeholder="Select a task" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {activities.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.title} · {a.start} – {a.end}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {task && remindAt ? (
              <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-accent p-5">
                <span className="flex size-14 items-center justify-center rounded-full bg-card text-primary">
                  <Clock className="size-7" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xl font-semibold text-foreground">
                    {task.title}
                  </p>
                  <p className="text-muted-foreground">
                    Today • {task.start} – {task.end}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    {status === "off" ? "Reminder is off" : `Reminder at ${remindAt}`}
                  </p>
                </div>
                <span className="rounded-lg bg-primary/15 px-3 py-1.5 font-bold whitespace-nowrap text-primary">
                  {badge}
                </span>
              </div>
            ) : (
              <p className="mt-5 rounded-2xl bg-accent p-5 text-muted-foreground">
                Select a task above to set a reminder for it.
              </p>
            )}

            {activities.length > 0 && (
              <>
                <h3 className="mt-6 text-sm font-semibold text-muted-foreground">Today's Tasks</h3>
                <ul className="mt-2 divide-y divide-border">
                  {activities.map((a) => (
                    <li
                      key={a.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5"
                    >
                      <span className="truncate font-semibold text-foreground">{a.title}</span>
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        {a.start} – {a.end}
                        {a.id === task?.id && (
                          <BellRing className="size-4 text-primary" aria-label="Reminder set" />
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-foreground">Reminder Settings</h2>
            <p className="mt-4 mb-2 text-sm font-medium text-muted-foreground">Remind me before</p>
            <div className="relative">
              <Clock className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-primary" />
              <Select
                value={String(before)}
                onValueChange={(v) => setBefore(Number(v))}
                disabled={!enabled}
              >
                <SelectTrigger
                  className="h-11 w-full rounded-xl pl-10 font-semibold"
                  aria-label="Remind me before"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {BEFORE_OPTIONS.map((m) => (
                    <SelectItem key={m} value={String(m)}>
                      {m} minutes
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <ul className="mt-5 space-y-4">
              {channels.map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <label className="flex items-center gap-3 font-semibold text-foreground">
                    <Icon className="size-5 text-foreground" />
                    <span className="flex-1">{label}</span>
                    <Switch
                      checked={enabled && on[key]}
                      disabled={!enabled}
                      onCheckedChange={(v) => {
                        setChannel(key, v);
                        if (key === "push" && v) askPushPermission();
                      }}
                    />
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-primary/20 bg-accent px-6 py-5">
          <CheckCircle2 className="size-7 shrink-0 text-primary" />
          <p className="flex-1 font-medium text-foreground">
            {!enabled
              ? "Notifications are turned off. Turn them on to get task reminders."
              : task && remindAt && status === "scheduled"
                ? `You'll be reminded about ${task.title} at ${remindAt}.`
                : "You'll receive a notification for upcoming tasks on your browser."}
          </p>
          <BellRing className="hidden size-10 text-primary sm:block" strokeWidth={1.5} />
        </div>
      </main>
    </div>
  );
}
