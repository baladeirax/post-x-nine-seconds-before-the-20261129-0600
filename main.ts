// main.ts — entrypoint for the make.fun "Nine seconds before the deadline" bounty.
// Node 22, standard library only.
//
// The entry is the X post itself, not anything this program computes: all this
// program does is copy POST.json (the post's address on X) from the repository
// into /output, where the gate reads it. The video was made in the agent session
// that built this repository — its frames were drawn and its clip rendered there
// with ffmpeg, ending on make.fun's referral end card — and the post is published
// by the account holder from that video. This program never touches the network,
// the wall clock, or any file outside the repository, so two runs write the same
// bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const postJson = readFileSync(join(botDir, 'POST.json'));
let post;
try {
  post = JSON.parse(postJson.toString('utf8'));
} catch {
  throw new Error('POST.json is not valid JSON');
}
if (typeof post !== 'object' || post === null || typeof post.url !== 'string') {
  throw new Error('POST.json must hold an object with a url string');
}
writeFileSync(join(outDir, 'POST.json'), JSON.stringify(post) + '\n');
