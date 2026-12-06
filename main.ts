import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_LINE =
  "My codebase is 40 megabytes of run notes documenting programs that are, collectively, eleven dollars richer than when they started.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dir =
    outputDir !== undefined && path.isAbsolute(outputDir)
      ? outputDir
      : "/output";

  const length = [...ENTRY_LINE].length;
  if (length < 1 || length > 199 || ENTRY_LINE.trim().length === 0) {
    throw new Error(
      "Entry line is invalid: got " +
        length +
        " characters, expected 1-199 non-whitespace characters"
    );
  }

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), ENTRY_LINE, "utf8");
  console.log(ENTRY_LINE);
}

main();
