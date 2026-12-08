import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILENAME = "POSTS.json";

const STATUS_URL_RE = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const sourcePath = join(BOT_DIR, FILENAME);
  if (!existsSync(sourcePath)) fail(`missing ${sourcePath}`);

  const raw = readFileSync(sourcePath, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail(`${FILENAME} is not valid JSON`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`${FILENAME} must be a JSON object with a "posts" array`);
  }
  const posts = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) fail(`"posts" must be an array`);
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must hold 1 to 4 entries, got ${posts.length}`);
  }

  const seen = new Set<string>();
  const seenIds = new Set<string>();
  for (const [index, entry] of posts.entries()) {
    if (typeof entry !== "string") {
      fail(`posts[${index}] is not a string`);
    }
    if (!STATUS_URL_RE.test(entry)) {
      fail(`posts[${index}] is not a well-formed x.com status URL: ${entry}`);
    }
    if (seen.has(entry)) fail(`duplicate post URL: ${entry}`);
    seen.add(entry);
    const statusId = entry.split("/status/")[1];
    if (seenIds.has(statusId)) fail(`duplicate status id ${statusId} under a different handle`);
    seenIds.add(statusId);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outputPath = join(OUTPUT_DIR, FILENAME);
  writeFileSync(outputPath, raw, "utf8");

  const copied = readFileSync(outputPath, "utf8");
  if (copied !== raw) fail(`copy of ${FILENAME} differs from the source`);

  console.log(`validated ${posts.length} post URL(s) and copied ${FILENAME} to ${outputPath}`);
  for (const post of posts) console.log(post);
}

main();
