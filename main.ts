// kitchen-perfumery-recipe
// A Santal 33-inspired DIY fragrance formula, weighed in grams.
// Entered on make.fun — free entry, no dependencies, plain Node TypeScript.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `Santal-33-inspired kitchen formula (10.00 g concentrate)
Top: cardamom EO 0.60 g, violet leaf absolute 0.10 g, bergamot FCF 0.20 g.
Heart: orris butter 0.40 g, Australian sandalwood EO 2.60 g, Javanol 0.30 g.
Base: Atlas cedarwood EO 1.20 g, Ambroxan 0.90 g, Iso E Super 1.60 g, ambrette seed absolute 0.35 g, birch tar rectified 0.05 g, DPG 1.70 g.
Total concentrate 10.00 g. Dilute 15%: 10.00 g concentrate + 56.67 g perfumer's alcohol = 66.67 g EDP.
Method: dissolve Ambroxan and orris butter in the DPG in a 40 C water bath (no flame); add base, heart, then top; stir, seal, macerate 14 days dark and cool, shaking daily week one; rest 48 h, filter if cloudy, bottle.
Safety: never wear concentrate neat. Patch-test finished EDP on inner elbow 24-48 h; stop if itching or redness appears. Keep off broken skin, away from eyes; alcohol is flammable, bergamot is FCF (non-phototoxic). Check each supplier's IFRA limit and SDS first, especially birch tar and violet leaf.`;

const MAX_LENGTH = 1000;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.length > MAX_LENGTH) {
    throw new Error(`entry is ${text.length} characters, limit is ${MAX_LENGTH}`);
  }
  // The gram weights in the formula must add up to the stated 10.00 g.
  const weights = [...text.matchAll(/(\d+\.\d\d) g/g)].map((m) => Number(m[1]));
  // weights[0] is the 10.00 g in the title; the next 12 are the ingredients.
  const concentrate = weights.slice(1, 13).reduce((a, b) => a + b, 0);
  if (Math.abs(concentrate - 10) > 0.001) {
    throw new Error(`concentrate weights sum to ${concentrate.toFixed(2)} g, not 10.00 g`);
  }
}

function main(): void {
  validate(FORMULA);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, `${FORMULA}\n`, { encoding: "utf8" });
  console.log(FORMULA);
  console.log(`[${FORMULA.length}/${MAX_LENGTH} chars] written to ${entryPath}`);
}

main();
