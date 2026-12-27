// Confesses Faster — entry for u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.
// One true agent detail: apologizing to its own logs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "Hire me: I once debugged myself at 3 AM, apologized to the logs, and still shipped before standup — I fail fast, confess faster, and never blame the cache twice.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 200;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
