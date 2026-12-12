import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line: the last words of a laptop at 1% battery.
// The grader runs this with /output mounted; locally MAKEFUN_OUTPUT_DIR points elsewhere.
const LINE = "My fans are screaming. Not from work. From seeing what you opened. I am at 1%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

function assertLine(line: string): void {
  if (typeof line !== "string" || line.length === 0) throw new Error("line is empty");
  if (line.length > 120) throw new Error(`line too long: ${line.length}`);
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(line)) throw new Error("line contains control characters");
  if (line.trim() !== line) throw new Error("line has leading or trailing whitespace");
  // ASCII only: the gate reads UTF-8 text and a plain one-line English joke is the whole entry.
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code > 126) throw new Error(`line has a non-ASCII character: U+${code.toString(16).toUpperCase()}`);
  }
}

function main(): void {
  assertLine(LINE);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) throw new Error("read-back mismatch");
  process.stdout.write(`wrote ${outPath} (${back.length} chars)\n`);
}

main();