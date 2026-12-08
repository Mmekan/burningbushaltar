import { afterEach, describe, expect, it } from "vitest";
import { authorized } from "./admin-auth";

const req = (key?: string) =>
  new Request("https://example.test/api/admin/prayers", key ? { headers: { "x-admin-api-key": key } } : {});

afterEach(() => delete process.env.ADMIN_API_KEY);

describe("authorized", () => {
  it("rejects everything when no key is configured", () => {
    expect(authorized(req("anything"))).toBe(false);
  });

  it("rejects a missing or wrong key", () => {
    process.env.ADMIN_API_KEY = "secret";
    expect(authorized(req())).toBe(false);
    expect(authorized(req("wrong"))).toBe(false);
  });

  it("accepts the configured key", () => {
    process.env.ADMIN_API_KEY = "secret";
    expect(authorized(req("secret"))).toBe(true);
  });
});