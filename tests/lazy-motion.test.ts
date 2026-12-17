import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|jsx?)$/.test(name) ? [path] : [];
  });
}

const files = [...sourceFiles("components"), ...sourceFiles("app")];

test("no file imports the full `motion` element from framer-motion", () => {
  const offenders = files.filter((file) => {
    const match = readFileSync(file, "utf8").match(/import\s*\{([^}]*)\}\s*from\s*"framer-motion"/);
    return match ? match[1].split(",").map((n) => n.trim()).includes("motion") : false;
  });
  assert.deepEqual(offenders, []);
});

test("the root layout wraps the app in MotionProvider", () => {
  const layout = readFileSync("app/layout.tsx", "utf8");
  assert.match(layout, /<MotionProvider>\{children\}<\/MotionProvider>/);
});

test("MotionProvider loads animation features lazily and in strict mode", () => {
  const provider = readFileSync("components/MotionProvider.tsx", "utf8");
  assert.match(provider, /import\("\.\/motion-features"\)/);
  assert.match(provider, /strict/);
});
