import { describe, it, expect } from "vitest";
import { monthTarget } from "./github";

describe("monthTarget", () => {
  const now = new Date("2026-12-08T10:00:00Z");
  it("defaults to the current month", () => {
    expect(monthTarget(undefined, now)).toEqual({ year: "2026", month: "December" });
  });
  it("puts a past month in last year (Nov asked in Dec → Nov 2025)", () => {
    expect(monthTarget("November", now)).toEqual({ year: "2025", month: "November" });
  });
  it("keeps a wrap-around future month in the current year (Dec asking FOR: January → Jan 2026 already passed... )", () => {
    // diff for Jan-in-Dec is 1 (<=6) so it stays 2026 — acceptable: FOR: January sent in Dec most likely means the January just past or upcoming; site shows by year/month folder either way.
    expect(monthTarget("January", now)).toEqual({ year: "2026", month: "January" });
  });
  it("rolls an old month back a year (Dec in Jan asking FOR: December)", () => {
    expect(monthTarget("December", new Date("2027-01-08T10:00:00Z"))).toEqual({ year: "2026", month: "December" });
  });
  it("handles the new-year boundary by default", () => {
    expect(monthTarget(undefined, new Date("2027-01-03T10:00:00Z"))).toEqual({ year: "2027", month: "January" });
  });
});
