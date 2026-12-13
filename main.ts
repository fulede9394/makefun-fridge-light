// The night-shift bulb files its report on the 3 a.m. raid.
import fs from "node:fs";
import path from "node:path";

const nightReport = {
  outputDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  characterCap: 160,
  testimony:
    "3:04 a.m.: you ate your roommate's labeled tiramisu, whispering 'just checking it's not expired' — at breakfast you'll blame the cat. The cat was with me.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("testimony must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("testimony must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`testimony exceeds ${cap} characters`);
  }
  return trimmed;
}

function fileReport(): void {
  const text = validate(nightReport.testimony, nightReport.characterCap);
  fs.mkdirSync(nightReport.outputDir, { recursive: true });
  fs.writeFileSync(path.join(nightReport.outputDir, "entry.txt"), `${text}\n`, "utf8");
}

fileReport();
