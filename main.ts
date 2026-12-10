import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel: small-batch baked cinnamon sugar donuts (makes 6) —
// exact amounts, times and temperatures, cinnamon sugar coating, 3 tips.
// Output requirement: exactly 649 bytes, UTF-8, no trailing newline.
const head =
  "Cinnamon Sugar Baked Donuts (makes 6)\n\nHeat the oven to 180C and grease a 6-hole donut pan. Mix 125g plain flour, 50g caster sugar, 1 tsp baking powder, 1/4 tsp salt and 1/2 tsp cinnamon. Whisk 60ml milk, 1 egg, 30g melted butter and 1 tsp vanilla, then stir into the dry mix until just combined. ";
const method =
  "Pipe the batter into the rings, filling each two-thirds full, and bake 10-12 minutes until springy. Cool 5 minutes in the pan, then turn out. ";
const finish =
  "For the coating, mix 50g caster sugar with 1 tsp cinnamon; brush with 15g melted butter and roll in the sugar.\n\nTips: do not overmix or the donuts turn tough; a toothpick should come out clean; coat while warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = [head, method, finish].join("");

if (Buffer.byteLength(entry, "utf8") !== 649) {
  throw new Error(
    `entry must be exactly 649 bytes, got ${Buffer.byteLength(entry, "utf8")}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
