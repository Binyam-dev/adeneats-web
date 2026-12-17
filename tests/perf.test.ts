import assert from "node:assert/strict";
import test from "node:test";
import { fetchWithTimeout } from "../lib/fetch-timeout.ts";
import { COOK_LISTING_SELECT, PUBLIC_LISTING_LIMIT, ADMIN_LISTING_LIMIT } from "../lib/order-columns.ts";

// AbortSignal.timeout timers are unref'd, so keep the event loop alive while a test awaits one.
async function withKeepAlive<T>(run: () => Promise<T>): Promise<T> {
  const keep = setInterval(() => {}, 10);
  try {
    return await run();
  } finally {
    clearInterval(keep);
  }
}

test("fetchWithTimeout aborts a hanging request", async () => {
  const hanging: typeof fetch = (_input, init) =>
    new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
    });
  await withKeepAlive(() => assert.rejects(() => fetchWithTimeout(20, hanging)("https://example.test")));
});

test("fetchWithTimeout passes successful responses through", async () => {
  const ok: typeof fetch = async () => new Response("ok");
  const res = await fetchWithTimeout(1000, ok)("https://example.test");
  assert.equal(await res.text(), "ok");
});

test("fetchWithTimeout still honours a caller abort signal", async () => {
  const hanging: typeof fetch = (_input, init) =>
    new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
    });
  const controller = new AbortController();
  const pending = fetchWithTimeout(5000, hanging)("https://example.test", { signal: controller.signal });
  controller.abort(new Error("caller"));
  await assert.rejects(() => pending, /caller/);
});

test("listing select never uses a wildcard and lists the CookListing columns", () => {
  assert.ok(!COOK_LISTING_SELECT.includes("*"));
  for (const col of ["id", "name", "bio", "city", "cuisine_specialty", "photo_url", "menu_items(", "price_cents", "fasting_friendly"]) {
    assert.ok(COOK_LISTING_SELECT.includes(col), col);
  }
});

test("list limits are bounded", () => {
  assert.ok(PUBLIC_LISTING_LIMIT > 0 && PUBLIC_LISTING_LIMIT <= 100);
  assert.ok(ADMIN_LISTING_LIMIT > 0 && ADMIN_LISTING_LIMIT <= 500);
});
