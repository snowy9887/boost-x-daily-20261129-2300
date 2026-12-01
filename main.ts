// Boost-X daily entry for make.fun (boost-x-daily-20261129-2300), Node 22, standard
// library only.
//
// The entry itself is the two X posts listed in POSTS.json: both from @snowy9887,
// each quoting a different @makefunai post at or above the floor post, each carrying
// the bounty link, @makefunai and one of the account's play codes. The house reads
// POSTS.json from this repository and the posts' likes, reposts and quotes from X.
// Both posts were FxTwitter-verified 1 Dec 2026: post 1 quotes the floor post
// 2126921423385944263 (play code makefun-lunar-quiver-clam), post 2 quotes the
// @makefunai "MADE WITH AI: Matt Gittleson" post 2127569594709884952 (play code
// makefun-pickle-mesa-kitten). All this program has to do is hand POSTS.json to
// from the repository root, checks it parses and holds a non-empty posts array,
// and writes it unchanged to the output directory.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length === 0
) {
  // An empty or malformed list means the entry has no posts to score, so fail
  // loudly instead of handing the grader an empty file.
  console.error('POSTS.json must hold a non-empty "posts" array of X post URLs.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(parsed, null, 2) + '\n');
console.log(`Wrote ${(parsed as { posts: unknown[] }).posts.length} post(s) to ${OUTPUT_DIR}/POSTS.json.`);
