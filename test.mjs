import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert";

const dir = mkdtempSync(join(tmpdir(), "laugh-"));
execFileSync(process.execPath, ["main.ts"], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
});
const out = readFileSync(join(dir, "entry.txt"), "utf8");
const entry = readFileSync("entry.txt", "utf8");
assert.equal(out, entry);
const line = out.trimEnd();
assert.ok(!line.includes("\n"));
assert.ok(line.length >= 1 && line.length <= 200);
console.log("ok", line.length, line);
