// Reverse the lines of a text file.
// Brief contract: first CLI argument is the input file path, result to stdout.
// Harness contract (program/v1): read the only /input/<id>.in, write /output/<id>.out.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function reverseLines(content: string): string {
  if (content.length === 0) return "";
  const body = content.endsWith("\n") ? content.slice(0, -1) : content;
  return body.split("\n").reverse().join("\n") + "\n";
}

const argPath = process.argv[2];
if (argPath) {
  process.stdout.write(reverseLines(readFileSync(argPath, "utf8")));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const id = file.slice(0, -3);
    const content = readFileSync(join(inputDir, file), "utf8");
    writeFileSync(join(outputDir, id + ".out"), reverseLines(content));
  }
}
