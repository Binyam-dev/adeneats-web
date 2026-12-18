import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("every page gets a canonical URL relative to itself", () => {
  assert.ok(read("app/layout.tsx").includes('canonical: "./"'));
});

test("www redirects permanently to the bare domain", () => {
  const config = read("next.config.ts");
  assert.ok(config.includes("www.adeneats.com"));
  assert.ok(config.includes('destination: "https://adeneats.com/:path*"'));
});

test("the homepage headline has a space between every word", () => {
  const headline = read("components/cinematic/KineticHeadline.tsx");
  assert.ok(headline.includes('<span className="sr-only"> </span>'));
});

test("structured data is Organization plus WebSite, not LocalBusiness", () => {
  const page = read("app/page.tsx");
  assert.ok(page.includes('"@type": "Organization"'));
  assert.ok(page.includes('"@type": "WebSite"'));
  assert.ok(!page.includes("LocalBusiness\","), "no LocalBusiness type");
});

test("Amharic text is tagged lang=am", () => {
  const files = [
    "components/Hero.tsx",
    "components/Nav.tsx",
    "components/FidelMarquee.tsx",
    "components/CoffeeCeremony.tsx",
    "components/DishCard.tsx",
  ];
  for (const file of files) {
    const text = read(file);
    for (const line of text.split("\n")) {
      if (line.includes("font-ethiopic") && /<(p|span|div) /.test(line)) {
        assert.ok(line.includes('lang="am"'), `${file}: ${line.trim().slice(0, 80)}`);
      }
    }
  }
});

test("legal and policy pages have descriptions of a useful length", () => {
  for (const route of ["privacy", "terms", "refunds", "cookies", "delete-account"]) {
    const page = read(`app/${route}/page.tsx`);
    const match = page.match(/description:\s*"([^"]+)"/);
    assert.ok(match, `${route} has a description`);
    assert.ok(match[1].length >= 90 && match[1].length <= 160, `${route} description is ${match[1].length} chars`);
  }
});

test("clickjacking and framing are blocked by headers", () => {
  const vercel = read("vercel.json");
  assert.ok(vercel.includes("X-Frame-Options"));
  assert.ok(vercel.includes("frame-ancestors 'none'"));
});

test("light sections use the dark berbere ink, which meets 4.5:1 on cream", () => {
  assert.ok(read("app/tokens.css").includes("--color-berbere-ink: #a8321a"));
  const heading = read("components/cinematic/SceneHeading.tsx");
  assert.ok(heading.includes('light ? "text-berbere-ink"'));
  assert.ok(!heading.includes("/35"), "no 35% opacity numerals");
  assert.ok(!read("components/cinematic/AnimatedOrderDemo.tsx").includes("berbere-text"));
});

test("the hero image is high priority", () => {
  assert.ok(read("components/Hero.tsx").includes('fetchPriority="high"'));
});
