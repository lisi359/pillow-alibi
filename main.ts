// The Pillow's Alibi — one funny line, at most 160 characters.
// The pillow pleads its case in court: six years of drool on the stand,
// and the nine minutes it kept him asleep were only the interest coming due.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const alibi =
  "Your Honor, after six years of being drooled on, I didn't make him late — I collected nine minutes of interest.";

function check(text: string): void {
  const length = [...text].length;
  if (length === 0 || length > 160) {
    throw new Error(`alibi is ${length} chars, cap is 160`);
  }
  if (text.includes("\n")) throw new Error("alibi must stay on one line");
  if (text.trim() !== text) throw new Error("alibi must not have surrounding space");
}

check(alibi);

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, alibi, "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, alibi, "utf8");
}
console.log(`pillow alibi (${[...alibi].length} chars) written to ${destination}`);
