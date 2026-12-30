import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getStoreLinks, readStoreLinks } from "../lib/stores.ts";

const APPLE = "https://apps.apple.com/us/app/id6790219131";
const GOOGLE = "https://play.google.com/store/apps/details?id=com.adencommunity.eats";
const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("both store links present: the launch state is on", () => {
  assert.deepEqual(getStoreLinks(APPLE, GOOGLE), { appStore: APPLE, playStore: GOOGLE });
});

test("one store link missing: the launch state stays off", () => {
  assert.equal(getStoreLinks(APPLE, undefined), null);
  assert.equal(getStoreLinks(undefined, GOOGLE), null);
  assert.equal(getStoreLinks("", ""), null);
  assert.equal(getStoreLinks("   ", GOOGLE), null);
});

test("only https links on the real store hosts count", () => {
  assert.equal(getStoreLinks("http://apps.apple.com/us/app/id1", GOOGLE), null);
  assert.equal(getStoreLinks("https://apps.apple.com.evil.example/app", GOOGLE), null);
  assert.equal(getStoreLinks(APPLE, "https://example.com/store/apps/details?id=x"), null);
  assert.equal(getStoreLinks(APPLE, "javascript:alert(1)"), null);
  assert.equal(getStoreLinks("not a url", GOOGLE), null);
});

test("links are trimmed before use", () => {
  assert.deepEqual(getStoreLinks(`  ${APPLE}  `, ` ${GOOGLE}`), { appStore: APPLE, playStore: GOOGLE });
});

test("with no environment variables the site keeps its waitlist wording", () => {
  const saved = { a: process.env.APP_STORE_URL, p: process.env.PLAY_STORE_URL };
  delete process.env.APP_STORE_URL;
  delete process.env.PLAY_STORE_URL;
  try {
    assert.equal(readStoreLinks(), null);
    process.env.APP_STORE_URL = APPLE;
    assert.equal(readStoreLinks(), null, "App Store alone is not enough");
    process.env.PLAY_STORE_URL = GOOGLE;
    assert.deepEqual(readStoreLinks(), { appStore: APPLE, playStore: GOOGLE });
  } finally {
    if (saved.a === undefined) delete process.env.APP_STORE_URL; else process.env.APP_STORE_URL = saved.a;
    if (saved.p === undefined) delete process.env.PLAY_STORE_URL; else process.env.PLAY_STORE_URL = saved.p;
  }
});

test("pages pass the store links through, and nothing reads the old single URL", () => {
  for (const file of [
    "app/page.tsx",
    "app/order/page.tsx",
    "app/order/[id]/page.tsx",
    "app/delete-account/page.tsx",
    "components/LegalPage.tsx",
  ]) {
    const text = read(file);
    assert.ok(text.includes("storeLinks"), `${file} passes storeLinks to Nav`);
    assert.ok(!text.includes("appStoreUrl"), `${file} no longer uses appStoreUrl`);
  }
  assert.ok(read("components/Nav.tsx").includes("storeLinks"));
  assert.ok(read("components/Hero.tsx").includes("storeLinks"));
  assert.ok(!read("components/Hero.tsx").includes("void appStoreUrl"));
});

test("pre-launch wording stays as the default and launch wording is behind the switch", () => {
  const hero = read("components/Hero.tsx");
  assert.ok(hero.includes('"Coming to the DMV"') && hero.includes('"Now in the DMV"'));
  const nav = read("components/Nav.tsx");
  assert.ok(nav.includes('"Join the waitlist"') && nav.includes('"Get the app"'));
  assert.ok(read("components/cinematic/AnimatedOrderDemo.tsx").includes('"App concept · not live"'));
});
