import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type ActivityIcon = "gym" | "study" | "lunch" | "other";

export type Activity = {
  id: string;
  title: string;
  start: string;
  end: string;
  icon: ActivityIcon;
  done: boolean;
};

export const SEED_ACTIVITIES: Activity[] = [
  { id: "gym", title: "Gym", start: "09:00", end: "10:00", icon: "gym", done: true },
  { id: "study", title: "Study", start: "10:00", end: "12:00", icon: "study", done: true },
  { id: "lunch", title: "Lunch", start: "13:00", end: "14:00", icon: "lunch", done: false },
  { id: "call", title: "Team Call", start: "15:00", end: "16:00", icon: "other", done: true },
  { id: "walk", title: "Evening Walk", start: "18:00", end: "19:00", icon: "other", done: false },
];

export function computeProgress(activities: Pick<Activity, "done">[]) {
  const total = activities.length;
  const completed = activities.filter((a) => a.done).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, upcoming: total - completed, percent };
}

export function iconForTitle(title: string): ActivityIcon {
  const t = title.toLowerCase();
  if (/gym|workout|exercise|run/.test(t)) return "gym";
  if (/study|read|class|learn/.test(t)) return "study";
  if (/lunch|dinner|breakfast|meal|eat/.test(t)) return "lunch";
  return "other";
}

export type ActivityInput = { title: string; start: string; end: string };

export function removeActivity(list: Activity[], id: string): Activity[] {
  return list.filter((a) => a.id !== id);
}

export function editActivity(list: Activity[], id: string, input: ActivityInput): Activity[] {
  return list
    .map((a) => (a.id === id ? { ...a, ...input, icon: iconForTitle(input.title) } : a))
    .sort((a, b) => a.start.localeCompare(b.start));
}

type Ctx = {
  activities: Activity[];
  addActivity: (input: ActivityInput) => void;
  updateActivity: (id: string, input: ActivityInput) => void;
  deleteActivity: (id: string) => void;
  toggleActivity: (id: string) => void;
};

const ActivitiesContext = createContext<Ctx | null>(null);

export function ActivitiesProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>(SEED_ACTIVITIES);

  const addActivity = useCallback<Ctx["addActivity"]>(({ title, start, end }) => {
    setActivities((prev) =>
      [
        ...prev,
        { id: `a-${Date.now()}`, title, start, end, icon: iconForTitle(title), done: false },
      ].sort((a, b) => a.start.localeCompare(b.start)),
    );
  }, []);

  const toggleActivity = useCallback<Ctx["toggleActivity"]>((id) => {
    setActivities((prev) => prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a)));
  }, []);

  const updateActivity = useCallback<Ctx["updateActivity"]>((id, input) => {
    setActivities((prev) => editActivity(prev, id, input));
  }, []);

  const deleteActivity = useCallback<Ctx["deleteActivity"]>((id) => {
    setActivities((prev) => removeActivity(prev, id));
  }, []);

  const value = useMemo(
    () => ({ activities, addActivity, updateActivity, deleteActivity, toggleActivity }),
    [activities, addActivity, updateActivity, deleteActivity, toggleActivity],
  );
  return <ActivitiesContext.Provider value={value}>{children}</ActivitiesContext.Provider>;
}

export function useActivities() {
  const ctx = useContext(ActivitiesContext);
  if (!ctx) throw new Error("useActivities must be used inside ActivitiesProvider");
  return ctx;
}
