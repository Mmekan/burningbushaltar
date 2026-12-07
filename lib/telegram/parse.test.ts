import { describe, it, expect } from "vitest";
import { parseDraft } from "./parse";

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
});
