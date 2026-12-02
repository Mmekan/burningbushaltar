import { describe, it, expect } from "vitest";
import { filterPoints } from "./archive";

const pts = [
  { text: "My voice carry the voice of God." },
  { text: "Every ancient door stays open." },
];

describe("filterPoints", () => {
  it("returns everything for an empty query", () => {
    expect(filterPoints(pts, "")).toHaveLength(2);
  });
  it("matches case-insensitively", () => {
    expect(filterPoints(pts, "VOICE")).toHaveLength(1);
  });
  it("trims the query", () => {
    expect(filterPoints(pts, "  door  ")).toHaveLength(1);
  });
  it("returns empty for no match", () => {
    expect(filterPoints(pts, "zzz")).toHaveLength(0);
  });
  it("drops blank-text points even with an empty query", () => {
    const withBlanks = [...pts, { text: "" }, { text: "   " }];
    expect(filterPoints(withBlanks, "")).toHaveLength(2);
    expect(filterPoints(withBlanks, "door")).toHaveLength(1);
  });
});
