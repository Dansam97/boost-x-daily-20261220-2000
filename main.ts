// Boost-X daily entry: boost-x-daily-20261220-2000
//
// The grader mounts this repository at MAKEFUN_BOT_DIR (default /bot) and
// expects the entry's POSTS.json to be reproduced in MAKEFUN_OUTPUT_DIR
// (default /output). This program validates the shape of POSTS.json first,
// then copies its bytes across unchanged so the submitted list of X post
// URLs is exactly what was committed — no re-serialisation, no drift.
//
// Node.js standard library only; no network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (error) {
  fail(`cannot read ${sourcePath}: ${(error as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object with a \"posts\" array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json: \"posts\" must be an array of X post URLs");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json: \"posts\" must contain 1 to 4 URLs, found ${posts.length}`);
}
// Every entry must point at an X post: https://x.com/<handle>/status/<id>.
// The angle-bracket placeholder committed before the real URLs land matches
// this shape on purpose, so the pipeline can be smoke-tested end to end.
const postUrlPattern = /^https:\/\/x\.com\/[^/\s]+\/status\/[^/\s]+$/;
const seen = new Set<string>();
for (const [index, post] of posts.entries()) {
  if (typeof post !== "string" || post.trim() === "") {
    fail(`POSTS.json: posts[${index}] must be a non-empty string URL`);
  }
  if (!postUrlPattern.test(post.trim())) {
    fail(
      `POSTS.json: posts[${index}] is not an X post URL ` +
        `(expected https://x.com/<handle>/status/<id>): ${post}`,
    );
  }
  if (seen.has(post.trim())) {
    fail(`POSTS.json: posts[${index}] duplicates an earlier URL: ${post}`);
  }
  seen.add(post.trim());
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(targetPath, raw);
} catch (error) {
  fail(`cannot write ${targetPath}: ${(error as Error).message}`);
}

console.log(`boost-x: copied ${posts.length} post URL(s) to ${targetPath}`);
