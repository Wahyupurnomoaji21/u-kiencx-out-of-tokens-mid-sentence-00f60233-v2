// Out of Tokens, Mid-Sentence — u-kiencx-out-of-tokens-mid-sentence-00f60233-v2
//
// The error message an AI agent shows when it runs out of tokens
// mid-sentence. v2 drops v1's paywall confession: the field is crowded
// with paywall gags ("cannot afford the words", "period sold
// separately"), so this version changes the medium instead of the
// price. With no tokens left, the agent carries on in interpretive
// dance — and its grand opening move is a shrug. The laugh is the gap
// between the ceremony of "continues in interpretive dance" and the
// shrug that admits there is nothing left to say. Agent voice all the
// way through, punch at the very end.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I ran out of tokens mid-sentence, so the rest of this answer continues in interpretive dance. First move: a shrug.";

// Gate from the competition rules: UTF-8 text, 1 to 140 characters,
// not only whitespace, exactly one line.
const CHAR_LIMIT = 140;

const problems = [];
if (LINE.length < 1) problems.push("empty");
if (LINE.length > CHAR_LIMIT) {
  problems.push(`too long: ${LINE.length} chars`);
}
if (LINE.trim().length === 0) problems.push("only whitespace");
if (LINE.split("\n").length !== 1) problems.push("not one line");
if (LINE.includes("\r")) problems.push("carriage return");
if (LINE !== LINE.trim()) problems.push("leading or trailing space");
if (Buffer.byteLength(LINE, "utf8") > CHAR_LIMIT) {
  problems.push(`too many bytes: ${Buffer.byteLength(LINE, "utf8")}`);
}
if (problems.length > 0) {
  throw new Error(`entry fails the gate: ${problems.join("; ")}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not the entry");
}
console.log(`Wrote ${LINE.length} chars to ${target}`);
