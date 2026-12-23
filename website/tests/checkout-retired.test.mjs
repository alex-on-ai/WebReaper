import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/checkout/route.ts";

test("retired checkout rejects every request before any outbound notification", async (t) => {
  const outbound = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Retired checkout must not perform network requests");
  });

  for (const body of [
    JSON.stringify({ plan: "cloud", email: "test@example.com" }),
    JSON.stringify({ plan: "../../", email: "probe@example.com" }),
    "not JSON",
    "",
  ]) {
    const response = await POST(new Request("http://localhost/api/checkout", {
      method: "POST",
      body,
    }));
    assert.equal(response.status, 410);
    assert.equal((await response.json()).ok, false);
  }

  assert.equal(outbound.mock.callCount(), 0);
});
