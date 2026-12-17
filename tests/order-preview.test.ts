import assert from "node:assert/strict";
import test from "node:test";
import { isUnconfiguredPreview } from "../lib/order-preview.ts";

const URL = "https://example.supabase.co";
const KEY = "public-anon-key";

test("production never takes the preview fallback, even with settings missing", () => {
  assert.equal(isUnconfiguredPreview({ VERCEL_ENV: "production" }), false);
  assert.equal(
    isUnconfiguredPreview({ VERCEL_ENV: "production", NEXT_PUBLIC_SUPABASE_URL: URL }),
    false,
  );
});

test("a preview with no Supabase settings uses the fallback", () => {
  assert.equal(isUnconfiguredPreview({ VERCEL_ENV: "preview" }), true);
});

test("a preview missing either setting uses the fallback", () => {
  assert.equal(isUnconfiguredPreview({ VERCEL_ENV: "preview", NEXT_PUBLIC_SUPABASE_URL: URL }), true);
  assert.equal(
    isUnconfiguredPreview({ VERCEL_ENV: "preview", NEXT_PUBLIC_SUPABASE_ANON_KEY: KEY }),
    true,
  );
});

test("a configured preview reads real data", () => {
  assert.equal(
    isUnconfiguredPreview({
      VERCEL_ENV: "preview",
      NEXT_PUBLIC_SUPABASE_URL: URL,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: KEY,
    }),
    false,
  );
});

test("local builds without VERCEL_ENV follow the same rule as previews", () => {
  assert.equal(isUnconfiguredPreview({}), true);
  assert.equal(
    isUnconfiguredPreview({ NEXT_PUBLIC_SUPABASE_URL: URL, NEXT_PUBLIC_SUPABASE_ANON_KEY: KEY }),
    false,
  );
});
