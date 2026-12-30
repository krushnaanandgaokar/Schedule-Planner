import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useActivities, type Activity } from "./activities";

export const BEFORE_OPTIONS = [5, 10, 15, 30] as const;

export type ReminderChannel = "push" | "email" | "inApp";
export type ReminderStatus = "none" | "off" | "scheduled" | "passed" | "sent";

function toMinutes(clock: string) {
  const [h, m] = clock.split(":");
  return Number(h ?? 0) * 60 + Number(m ?? 0);
}

/** Clock time ("HH:MM") at which a reminder goes off for a task starting at `start`. */
export function reminderClock(start: string, minutesBefore: number): string {
  const total = Math.max(0, toMinutes(start) - minutesBefore);
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

/** Today's date and time at which the reminder goes off. */
export function reminderDate(start: string, minutesBefore: number, now: Date): Date {
  const total = toMinutes(reminderClock(start, minutesBefore));
  const at = new Date(now);
  at.setHours(Math.floor(total / 60), total % 60, 0, 0);
  return at;
}

type Ctx = {
  task: Activity | null;
  selectTask: (id: string) => void;
  before: number;
  setBefore: (minutes: number) => void;
  enabled: boolean;
  setEnabled: (on: boolean) => void;
  channels: Record<ReminderChannel, boolean>;
  setChannel: (channel: ReminderChannel, on: boolean) => void;
  status: ReminderStatus;
  /** Asks the browser for permission to show notifications; call from a click. */
  askPushPermission: () => void;
};

const RemindersContext = createContext<Ctx | null>(null);

export function RemindersProvider({ children }: { children: ReactNode }) {
  const { activities } = useActivities();
  const [taskId, setTaskId] = useState<string | null>(null);
  const [before, setBefore] = useState<number>(10);
  const [enabled, setEnabled] = useState(true);
  const [channels, setChannels] = useState<Record<ReminderChannel, boolean>>({
    push: true,
    email: false,
    inApp: true,
  });
  const [status, setStatus] = useState<ReminderStatus>("none");

  const task = activities.find((a) => a.id === taskId) ?? null;
  const title = task?.title;
  const start = task?.start;

  const channelsRef = useRef(channels);
  channelsRef.current = channels;
  const sentKey = useRef<string | null>(null);

  useEffect(() => {
    if (!title || !start) {
      setStatus("none");
      return;
    }
    if (!enabled) {
      setStatus("off");
      return;
    }
    const key = `${taskId}|${start}|${before}`;
    const delay = reminderDate(start, before, new Date()).getTime() - Date.now();
    if (delay <= 0) {
      setStatus(sentKey.current === key ? "sent" : "passed");
      return;
    }
    setStatus("scheduled");
    const timer = setTimeout(() => {
      sentKey.current = key;
      setStatus("sent");
      const body = `${title} starts at ${start} — in ${before} minutes.`;
      if (channelsRef.current.inApp) {
        toast(`Reminder: ${title}`, { description: body, duration: 20000 });
      }
      if (
        channelsRef.current.push &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        try {
          new Notification(`Reminder: ${title}`, { body, icon: "/favicon.svg" });
        } catch {
          // Some phone browsers only allow notifications from an installed app.
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [taskId, title, start, before, enabled]);

  const askPushPermission = useCallback(() => {
    if (!("Notification" in window)) {
      toast.info("This browser can't show push notifications. You'll get the in-app alert.");
      return;
    }
    if (Notification.permission === "denied") {
      toast.info("Notifications are blocked in your browser. You'll get the in-app alert.");
      return;
    }
    if (Notification.permission === "default") void Notification.requestPermission();
  }, []);

  const setChannel = useCallback<Ctx["setChannel"]>((channel, on) => {
    setChannels((prev) => ({ ...prev, [channel]: on }));
  }, []);

  const value = useMemo(
    () => ({
      task,
      selectTask: setTaskId,
      before,
      setBefore,
      enabled,
      setEnabled,
      channels,
      setChannel,
      status,
      askPushPermission,
    }),
    [task, before, enabled, channels, setChannel, status, askPushPermission],
  );
  return <RemindersContext.Provider value={value}>{children}</RemindersContext.Provider>;
}

export function useReminders() {
  const ctx = useContext(RemindersContext);
  if (!ctx) throw new Error("useReminders must be used inside RemindersProvider");
  return ctx;
}
