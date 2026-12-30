import { describe, expect, it } from "vitest";
import { reminderClock, reminderDate } from "../lib/reminders";

describe("reminder time", () => {
  it("reminds 10 minutes before Gym at 09:00, at 08:50", () => {
    expect(reminderClock("09:00", 10)).toBe("08:50");
  });

  it("crosses the hour for a 30 minute reminder", () => {
    expect(reminderClock("10:15", 30)).toBe("09:45");
  });

  it("goes off today at that clock time", () => {
    const at = reminderDate("09:00", 10, new Date(2026, 11, 29, 7, 30, 12));
    expect(at).toEqual(new Date(2026, 11, 29, 8, 50, 0, 0));
  });
});
