// Donut Duel entry: matcha glazed baked donuts.
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Matcha Glazed Baked Donuts

Whisk 1 cup flour, 1/2 cup sugar, 1 tsp baking powder, 1/2 tsp salt, 2 tsp matcha. In a second bowl whisk 1 egg, 1/2 cup milk, 3 tbsp melted butter, 1 tsp vanilla. Pour wet into dry; stir until smooth, 20 seconds. Spoon into a greased 6-hole pan, two-thirds full each. Bake 10 minutes at 180°C, until a toothpick is clean. Cool 5 minutes in the pan, then turn out and cool 20 minutes — warm donuts melt the glaze.

Glaze: whisk 1 cup icing sugar, 2 tbsp milk and 1 tsp matcha until it coats a spoon. Dip the top of each cooled donut, let the excess drip off, and set 10 minutes.

Makes 6. Tip: sift the matcha so the glaze stays smooth. Do not overmix, or the donuts turn tough. Keeps 2 days in a tin, one layer.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
