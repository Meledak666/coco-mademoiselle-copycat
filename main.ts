// Coco Mademoiselle Copycat — inspired-by recipe, gate 1-800 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const scentMl = [0.35, 0.25, 0.3, 0.25, 0.15, 0.3, 0.15, 0.15, 0.1];
const alcoholMl = 8.0;
const concentrate = scentMl.reduce((a, b) => a + b, 0);
if (Math.abs(concentrate - 2.0) > 1e-9) throw new Error("concentrate math");
if (Math.abs(concentrate + alcoholMl - 10.0) > 1e-9) throw new Error("total math");

const recipe = `MADEMOISELLE AT HOME — 10 ml, beginner-friendly
You need a 10 ml glass spray bottle, a small funnel and a pipette.
Blend in the bottle: bergamot FCF 0.35 ml, sweet orange 0.25 ml, rose absolute (10% dilution) 0.30 ml, jasmine absolute (10%) 0.25 ml, lychee fragrance oil 0.15 ml, patchouli 0.30 ml, vetiver 0.15 ml, vanilla extract (perfume grade) 0.15 ml, white musk fragrance oil 0.10 ml. That is 2.00 ml of scent; top up with 8.00 ml perfumer's alcohol for a 20% eau de parfum.
Cap, shake gently, rest in a dark drawer 7 days, shaking once a day. Bright citrus first, then rose-jasmine-lychee, settling into patchouli, vetiver, vanilla and clean musk.
Patch-test first; keep away from flame and eyes. Inspired by the notes, not the commercial formula.`;

if (recipe.length < 1 || recipe.length > 800) throw new Error(`gate ${recipe.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote ${recipe.length} chars`);
