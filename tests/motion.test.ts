import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  AUTO_MOTION_LIMIT_MS,
  magneticOffset,
  splitFlapSequence,
} from "../lib/motion.ts";

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

const dishNames = ["Doro Wat", "Kitfo", "Beyaynetu", "Awaze Tibs", "Shiro Wat", "Gomen"];

test("split-flap run ends before the 5 second auto-motion limit and rests on the first word", () => {
  const sequence = splitFlapSequence(dishNames, 900);
  const flips = sequence.length - 1;
  assert.ok(flips * 900 < AUTO_MOTION_LIMIT_MS, `${flips} flips x 900ms < 5000ms`);
  assert.equal(sequence[0], "Doro Wat");
  assert.equal(sequence.at(-1), "Doro Wat");
});

test("split-flap handles empty, single and duplicate words", () => {
  assert.deepEqual(splitFlapSequence([], 900), []);
  assert.deepEqual(splitFlapSequence(["Kitfo"], 900), ["Kitfo"]);
  assert.deepEqual(splitFlapSequence(["Kitfo", " Kitfo ", ""], 900), ["Kitfo"]);
  assert.deepEqual(splitFlapSequence(["A", "B"], 0), ["A"]);
});

test("magnetic offset leans toward the pointer and is capped", () => {
  const rect = { left: 0, top: 0, width: 200, height: 50 };
  assert.deepEqual(magneticOffset({ x: 100, y: 25 }, rect, 0.25, 6), { x: 0, y: 0 });
  assert.deepEqual(magneticOffset({ x: 120, y: 25 }, rect, 0.25, 6), { x: 5, y: 0 });
  assert.deepEqual(magneticOffset({ x: 400, y: -400 }, rect, 0.25, 6), { x: 6, y: -6 });
  assert.deepEqual(magneticOffset({ x: 10, y: 10 }, { ...rect, width: 0 }, 0.25, 6), { x: 0, y: 0 });
});

test("every new motion component respects Reduce Motion", () => {
  for (const file of [
    "components/motion/SplitFlapWord.tsx",
    "components/motion/MagneticButton.tsx",
    "components/Reveal.tsx",
    "components/Nav.tsx",
  ]) {
    assert.ok(read(file).includes("useReducedMotion"), `${file} reads the Reduce Motion setting`);
  }
});

test("magnetic effect is limited to devices with a hovering fine pointer", () => {
  const source = read("components/motion/MagneticButton.tsx");
  assert.ok(source.includes("(hover: hover) and (pointer: fine)"));
  assert.ok(source.includes('pointerType !== "mouse"'));
});

test("wipe entrance removes its clip when done so focus rings are not cut off", () => {
  assert.match(read("components/Reveal.tsx"), /transitionEnd:\s*\{\s*clipPath:\s*"none"/);
});

test("split-flap gives screen readers one stable sentence and hides the flipping word", () => {
  const source = read("components/motion/SplitFlapWord.tsx");
  assert.ok(source.includes('className="sr-only"'));
  assert.ok(source.includes('aria-hidden="true"'));
});

test("hero split-flap only names dishes, with no home-kitchen claims", () => {
  const hero = read("components/Hero.tsx");
  assert.ok(hero.includes("dishes.map((dish) => dish.name)"));
  assert.ok(!/home[- ]?(cooked|made|kitchen)/i.test(hero), "no home-cooked wording in the hero");
});

test("mobile menu dims the page and closes with Escape", () => {
  const nav = read("components/Nav.tsx");
  assert.ok(nav.includes("bg-black/55"));
  assert.ok(nav.includes('event.key === "Escape"'));
});
