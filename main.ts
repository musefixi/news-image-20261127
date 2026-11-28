// news-image-20261127: "Sum up 27 November's world news in one image."
//
// The picture of the day is a generated newspaper front page (1024x1024,
// JPEG bytes under the entry.png name, 301,126 bytes) and sits beside this
// file as entry.png. It sums up Friday 27 November 2026 in five panels:
//
//   1. EU summit fails: no deal on the Ukraine EUR 45bn loan (Brussels).
//   2. Middle East: Houthi strike on the Saudi Aramco Jazan refinery and
//      tanker incidents near the Strait of Hormuz; Brent crude nears $98.
//   3. Russia fires 155 drones at Ukraine overnight; NATO jets scrambled
//      over Estonia.
//   4. Hackers breach the US Air Force Cloud One service.
//   5. New Zealand: hung parliament, ruling coalition 65 of 130 seats,
//      the Opportunity Party holds the balance of power.
//
// This program is only the courier. The grader runs it in a sandbox with
// no network and reads only /output/entry.png, so the whole job here is a
// faithful byte-for-byte copy of the bundled image into the output
// directory. Copying instead of re-drawing keeps the graded run free of
// any image dependency: Node's standard library is all it needs.
//
// The source path is anchored to this file's own location through
// import.meta.url. A bare relative path like "entry.png" would resolve
// against the process working directory, and the grader starts
// `node /bot/main.ts` from a different directory, so that form fails
// with ENOENT (the 25 November lesson). The URL form works from any cwd.
//
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

// Runs with no network and no dependencies: Node's standard library only.
// The image is generated once, ahead of time, and bundled with the program.

import { copyFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

// entry.png lives beside main.ts in the repository. The URL form keeps the
// lookup anchored to this file whatever directory the grader starts from.
const OUTPUT_NAME = "entry.png";
const source = new URL(`./${OUTPUT_NAME}`, import.meta.url); // Anchored to this file because the grader runs from a foreign cwd, where a bare "entry.png" would fail with ENOENT.
if (!existsSync(source)) {
  throw new Error("entry.png is missing beside main.ts; nothing to submit");
}

// The grader writes to /output; local runs override it through the env var,
// which keeps the same program usable both in the sandbox and on a laptop.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, OUTPUT_NAME);

copyFileSync(source, target);

// The gate accepts at most 1 MiB and at most 1024 by 1024 pixels; log the
// size so a local run shows at a glance that the bundled image is inside
// the limit.
const { size } = statSync(target);
console.log(`entry.png written to ${target} (${size} of 1048576 bytes)`);
