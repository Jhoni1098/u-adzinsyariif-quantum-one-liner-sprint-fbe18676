import { mkdirSync, writeFileSync } from "node:fs";

// The joke, assembled from its two beats so the turn lands in one go.
const SETUP = "I don't procrastinate";
const PUNCH = "I exist in a superposition of working and not working until the deadline observes me.";

const line = `${SETUP} \u2014 ${PUNCH}`;

// The gate: /output/entry.txt must be 1 to 280 characters, not only whitespace.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
