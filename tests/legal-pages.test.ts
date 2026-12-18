import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { BUSINESS } from "../lib/business.ts";

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

const policyRoutes = ["privacy", "terms", "refunds", "cookies", "delete-account"];

test("every policy route has a page and is linked from the footer", () => {
  const footer = read("components/Footer.tsx");
  for (const route of policyRoutes) {
    assert.ok(existsSync(new URL(`../app/${route}/page.tsx`, import.meta.url)), `app/${route}/page.tsx exists`);
    assert.ok(footer.includes(`"/${route}"`), `footer links /${route}`);
  }
});

test("policy pages are listed in the sitemap", () => {
  const sitemap = read("app/sitemap.ts");
  for (const route of policyRoutes) assert.ok(sitemap.includes(`"/${route}"`), `sitemap has /${route}`);
});

test("the privacy page is real content, not the old placeholder", () => {
  const privacy = read("app/privacy/page.tsx");
  assert.ok(!privacy.includes("Placeholder"), "no placeholder text");
  for (const heading of ["Information we collect", "How we share information", "Children", "Your choices and rights"]) {
    assert.ok(privacy.includes(heading), `has "${heading}"`);
  }
});

test("policy drafts stay labelled until a lawyer signs off", () => {
  const layout = read("components/LegalPage.tsx");
  assert.ok(layout.includes("Draft, pending legal review before launch"));
  for (const route of ["privacy", "terms", "refunds", "cookies"]) {
    assert.ok(!read(`app/${route}/page.tsx`).includes("reviewed"), `${route} has not set reviewed`);
  }
});

test("both waitlist forms link the privacy policy and terms", () => {
  const form = read("components/WaitlistForm.tsx");
  assert.ok(form.includes('href="/privacy"'));
  assert.ok(form.includes('href="/terms"'));
  assert.ok(form.includes("Unsubscribe anytime"));
});

test("business details name the LLC and never a personal email", () => {
  assert.equal(BUSINESS.legalName, "Aden Community Ventures LLC");
  assert.match(BUSINESS.supportEmail, /@adeneats\.com$/);
  for (const file of ["lib/business.ts", "components/Footer.tsx", "app/privacy/page.tsx", "app/terms/page.tsx"]) {
    assert.ok(!/gmail\.com/i.test(read(file)), `${file} has no personal email`);
  }
});

test("the waitlist email tells people how to unsubscribe", () => {
  const email = read("lib/waitlist-email.ts");
  assert.ok((email.match(/To stop getting emails from us/g) ?? []).length === 2, "text and HTML versions");
  assert.ok(email.includes("Aden Community Ventures LLC"));
});

test("site copy no longer claims home-cooked or cottage-food meals", () => {
  for (const file of ["app/layout.tsx", "app/page.tsx", "app/terms/page.tsx", "components/Hero.tsx", "app/opengraph-image.tsx", "lib/waitlist-email.ts"]) {
    assert.ok(!/home-cooked|home cooked|cottage food/i.test(read(file)), `${file} has no home-cooked claim`);
  }
  const cooks = read("app/cooks/page.tsx");
  assert.ok(!/most Aden cooks operate from their home kitchen|cottage food requirements/i.test(cooks));
  assert.ok(cooks.includes("licensed kitchen"));
});

test("Speed Insights is disclosed in both the privacy and cookie policies", () => {
  assert.ok(read("app/layout.tsx").includes("<SpeedInsights />"));
  for (const route of ["privacy", "cookies"]) {
    assert.ok(read(`app/${route}/page.tsx`).includes("Speed Insights"), `${route} discloses Speed Insights`);
  }
});
