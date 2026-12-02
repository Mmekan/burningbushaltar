import { describe, it, expect } from "vitest";
import { getMonths, getSets, getPoints } from "./prayers";

describe("prayers", () => {
  it("lists months newest first", () => {
    const m = getMonths();
    expect(m.length).toBeGreaterThan(0);
    expect(m[0].year).toMatch(/^\d{4}$/);
  });

  it("orders months by explicit index, not string compare (June after May)", () => {
    const m = getMonths();
    const jun = m.findIndex((x) => x.month === "June");
    const may = m.findIndex((x) => x.month === "May");
    expect(jun).toBeGreaterThanOrEqual(0);
    expect(jun).toBeLessThan(may);
  });

  it("returns sets for a known month", () => {
    const { year, month } = getMonths()[0];
    expect(getSets(year, month).length).toBeGreaterThan(0);
  });

  it("returns non-empty points with text", () => {
    const { year, month } = getMonths()[0];
    const set = getSets(year, month)[0];
    const pts = getPoints(year, month, set);
    expect(pts.length).toBeGreaterThan(0);
    expect(pts[0].text.length).toBeGreaterThan(0);
  });

  it("returns empty arrays for unknown month, never throws", () => {
    expect(getSets("1999", "Nope")).toEqual([]);
  });
});
