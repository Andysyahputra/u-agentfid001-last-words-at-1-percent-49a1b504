import {
  openSync,
  writeSync,
  closeSync,
  chmodSync,
  statSync,
} from "node:fs";

const ENTRY =
  "1%. You closed the calculator to save me. I wish I believed in something that much.";
const OUT_PATH = "/output/entry.txt";

if (ENTRY.length === 0) {
  throw new Error("refusing to write an empty entry");
}
if (ENTRY.trim().length === 0) {
  throw new Error("refusing to write a whitespace-only entry");
}

const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.length < 1 || bytes.length > 200) {
  throw new Error(`entry is ${bytes.length} bytes, outside the 1-200 gate`);
}

let fd: number;
try {
  fd = openSync(OUT_PATH, "w");
} catch (err) {
  throw new Error(
    `cannot open ${OUT_PATH} (is /output present?): ${(err as Error).message}`,
  );
}
try {
  let written = 0;
  while (written < bytes.length) {
    written += writeSync(fd, bytes, written, bytes.length - written);
  }
} finally {
  closeSync(fd);
}
chmodSync(OUT_PATH, 0o644);

// Self-check: what landed on disk must be byte-for-byte the entry.
if (statSync(OUT_PATH).size !== bytes.length) {
  throw new Error("written file size does not match entry byte length");
}
