import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXPECTED_LENGTH = 719;

const ENTRY =
  "Brown-Butter Maple Donuts. 1 kg high-protein flour, 12 g instant yeast, 100 g sugar, 3 eggs (about 150 g), 420 ml warm milk, 90 g butter browned and cooled, 16 g salt. Mix flour, yeast, sugar and salt; add eggs and milk; knead 10 minutes, work in the brown butter, knead 5 more until silky and windowpane-clear. Proof 75 minutes at 27C until doubled. Roll 1.5 cm thick, cut 8 cm rings, proof 35 minutes until puffy. Fry at 172C, 75 seconds a side, until amber; drain on a rack. Toppings: maple glaze (200 g icing sugar, 3 tbsp maple syrup, 1 tbsp milk); candied pecans (80 g pecans, 2 tbsp sugar). Tips: brown the butter until it smells nutty, not burnt; keep oil at 170-175C; fry four at a time so the oil never cools.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the entry must be exactly 719 characters, no
// trailing newline, no BOM.
const written = readFileSync("/output/entry.txt", "utf8");
if (written.length !== EXPECTED_LENGTH || written !== ENTRY) {
  throw new Error(
    `entry.txt verification failed: expected ${EXPECTED_LENGTH} characters, got ${written.length}`,
  );
}
