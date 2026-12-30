import { describe, expect, it } from "vitest";
import { SEED_ACTIVITIES, computeProgress, editActivity, removeActivity } from "../lib/activities";

describe("computeProgress", () => {
  it("shows 60% when 3 of 5 activities are completed", () => {
    expect(computeProgress(SEED_ACTIVITIES)).toEqual({
      total: 5,
      completed: 3,
      upcoming: 2,
      percent: 60,
    });
  });

  it("shows 0% with no activities", () => {
    expect(computeProgress([]).percent).toBe(0);
  });

  it("updates the ring and counts after a task is deleted", () => {
    const afterDelete = removeActivity(SEED_ACTIVITIES, "gym");
    expect(afterDelete.map((a) => a.id)).not.toContain("gym");
    expect(computeProgress(afterDelete)).toEqual({
      total: 4,
      completed: 2,
      upcoming: 2,
      percent: 50,
    });
  });
});

describe("editActivity", () => {
  it("changes a task's name and time and keeps it done", () => {
    const edited = editActivity(SEED_ACTIVITIES, "gym", {
      title: "Yoga",
      start: "20:00",
      end: "21:00",
    });
    const yoga = edited.find((a) => a.id === "gym");
    expect(yoga).toMatchObject({ title: "Yoga", start: "20:00", end: "21:00", done: true });
    expect(edited.at(-1)?.id).toBe("gym");
    expect(edited).toHaveLength(5);
  });
});
