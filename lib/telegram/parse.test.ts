import { describe, it, expect } from "vitest";
import { monthCandidates, needsMonthConfirm, parseDraft } from "./parse";

const FULL = `TITLE: Register Your Voice
SCRIPTURE: 1 Kings 17:1
BODY:
My voice carry the voice of God.

My voice thunder in the place of prayers.`;

describe("parseDraft", () => {
  it("parses a full draft", () => {
    const r = parseDraft(FULL);
    if (!r.ok) throw new Error(r.error);
    expect(r.draft.set).toBe("Register Your Voice");
    expect(r.draft.scripture).toBe("1 Kings 17:1");
    expect(r.draft.points).toEqual([
      "My voice carry the voice of God.",
      "My voice thunder in the place of prayers.",
    ]);
  });

  it("allows a missing scripture", () => {
    const r = parseDraft("TITLE: X\nBODY:\nLine one.");
    if (!r.ok) throw new Error(r.error);
    expect(r.draft.scripture).toBeUndefined();
  });

  it("rejects a missing title", () => {
    expect(parseDraft("BODY:\nhello").ok).toBe(false);
  });

  it("rejects an empty body", () => {
    expect(parseDraft("TITLE: X\nBODY:\n\n").ok).toBe(false);
  });

  it("keeps blank-line separated points", () => {
    const r = parseDraft("TITLE: X\nBODY:\na\n\nb\n\nc");
    if (!r.ok) throw new Error(r.error);
    expect(r.draft.points).toHaveLength(3);
  });

  it("parses FOR: month, case-insensitive and abbreviated", () => {
    const r = parseDraft("TITLE: X\nFOR: december\nBODY:\na");
    if (!r.ok) throw new Error(r.error);
    expect(r.draft.for).toBe("December");
    const short = parseDraft("TITLE: X\nFOR: feb\nBODY:\na");
    if (!short.ok) throw new Error(short.error);
    expect(short.draft.for).toBe("February");
  });

  it("rejects an unknown FOR: month", () => {
    expect(parseDraft("TITLE: X\nFOR: Smtember\nBODY:\na").ok).toBe(false);
  });
});

describe("month confirm window", () => {
  it("asks on the first 7 days, not after", () => {
    expect(needsMonthConfirm(new Date("2026-12-03T10:00:00Z"))).toBe(true);
    expect(needsMonthConfirm(new Date("2026-12-07T23:59:00Z"))).toBe(true);
    expect(needsMonthConfirm(new Date("2026-12-08T00:00:00Z"))).toBe(false);
    expect(needsMonthConfirm(new Date("2026-01-01T00:00:00Z"))).toBe(true);
  });

  it("offers previous month first, then current", () => {
    expect(monthCandidates(new Date("2026-01-03T10:00:00Z"))).toEqual([
      { year: "2025", month: "December" },
      { year: "2026", month: "January" },
    ]);
    expect(monthCandidates(new Date("2026-12-03T10:00:00Z"))).toEqual([
      { year: "2026", month: "November" },
      { year: "2026", month: "December" },
    ]);
  });
});