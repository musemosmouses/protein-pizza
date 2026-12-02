// 1 kg High-Protein Pizza: writes one short pitch (1 to 600 characters)
// for the 1 kg high-protein pizza recipe to entry.txt.
// The pitch is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a pitch for a 1 kg chicken-crust pizza with about 180g of
// protein. The crust is minced chicken, egg and parmesan — no flour at
// all — and the numbers are grounded in published chicken-crust recipes
// (Skinnytaste ~136g protein per pizza, Basics With Bails ~204g) and add
// up per ingredient: chicken 95g, eggs 12g, parmesan 19g, mozzarella
// 33g, pepperoni 20g, passata ~2g, for about 180g in the whole kilo.
const ENTRY =
  "One kilo of pizza, 180g of protein — and it still eats like pizza. Mix 450g minced chicken with 2 eggs and 50g parmesan, press flat on parchment, bake 20 minutes at 200°C until golden: that's the crust, no flour at all. Top with 150g passata, 150g mozzarella and 100g turkey pepperoni, bake 10 more minutes. The maths: chicken 95g, eggs 12g, parmesan 19g, mozzarella 33g, pepperoni 20g — about 180g protein in the whole kilo, 22g a slice across eight slices. Crisp edges, bubbling cheese, real pizza pull. One tray feeds four, or meal-preps your lunches for the week. Bake it tonight.";

// The gate allows 1 to 600 characters; keep the limit in one named
// place so the guard and the error message can never drift apart.
const MAX_CHARS = 600;

// Guard: fail loudly instead of writing an entry the gate would refuse.
// An empty pitch and anything over the limit are both invalid.
function validateEntry(text: string): void {
  if (text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(
      `entry length ${text.length} is outside 1..${MAX_CHARS} characters`,
    );
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// Write the pitch exactly, with no trailing newline, so the file holds
// precisely the text the judge reads.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
