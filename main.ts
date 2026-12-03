// One-liner entry for u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
// Writes a single-line apology to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (falls back to a local ./output/ dir for local runs).
// Judge brief, in priority order:
//  1. on subject: an AI apologising after confidently fixing the WRONG bug
//  2. real laugh via a surprising turn / specific detail / undercut
//  3. humour lands on the agent's own misplaced confidence
//  4. short, clean, reads aloud in one pass
//  5. fresh — no coffee, Mondays, or blaming the compiler
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I was so sure I'd fixed your bug that I tested it three times, and only then realised I'd been testing the wrong screen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
