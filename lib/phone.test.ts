import { describe, it, expect } from "vitest";
import { toE164 } from "./phone";

describe("toE164", () => {
  it("converts a local 11-digit number", () => expect(toE164("0803 123 4567")).toBe("+2348031234567"));
  it("converts a 10-digit number", () => expect(toE164("8031234567")).toBe("+2348031234567"));
  it("keeps a 234 prefix", () => expect(toE164("2348031234567")).toBe("+2348031234567"));
  it("keeps an existing +234", () => expect(toE164("+234 803 123 4567")).toBe("+2348031234567"));
  it("rejects letters", () => expect(toE164("not a phone")).toBeNull());
  it("rejects too short", () => expect(toE164("0803")).toBeNull());
});
