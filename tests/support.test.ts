import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file: string) =>
  readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("the public support route has store-ready metadata and shared business contact", () => {
  const page = read("app/support/page.tsx");
  assert.ok(page.includes('title: "Support"'));
  assert.match(page, /description:\s*\n?\s*"[^"]{90,160}"/);
  assert.ok(page.includes("BUSINESS.supportEmail"));
  assert.ok(page.includes("BUSINESS.legalName"));
});

test("support covers the app review help paths without collecting secrets", () => {
  const page = read("app/support/page.tsx");
  for (const phrase of [
    "Account and sign-in",
    "Orders and payments",
    "Cook support",
    "Privacy and deletion",
    "Food safety or urgent order issue",
  ]) {
    assert.ok(page.includes(phrase), `missing support topic: ${phrase}`);
  }
  assert.ok(page.includes('href="/refunds"'));
  assert.ok(page.includes('href="/privacy"'));
  assert.ok(page.includes('href="/delete-account"'));
  assert.ok(page.includes("Never email a password"));
});

test("the site footer exposes the support route", () => {
  assert.ok(read("components/Footer.tsx").includes('["/support", "Support"]'));
});
