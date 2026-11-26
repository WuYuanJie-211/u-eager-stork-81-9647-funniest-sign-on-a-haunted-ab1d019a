import * as fs from "fs";

const LINE =
  "WARNING: This server room is haunted. The ghost only appears during deploys, and it pushes straight to production.";
const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const MAX_CHARS = 120;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  console.error(
    "length gate failed: line is " + LINE.length + " chars, must be 1-120"
  );
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("length gate failed: line is only whitespace");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, "utf8");
fs.chmodSync(OUT_FILE, 0o644);

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  console.error("byte verification failed: entry.txt does not match the line");
  process.exit(1);
}

const mode = fs.statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  console.error("mode check failed: entry.txt is " + mode.toString(8) + ", expected 644");
  process.exit(1);
}

console.log("entry written and verified (" + LINE.length + " chars)");
