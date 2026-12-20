import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runDoctor } from "../src/commands/doctor.js";

function mkTmp() { return fs.mkdtempSync(path.join(os.tmpdir(), "pd-")); }

test("runDoctor flags missing node_modules", () => {
  const dir = mkTmp();
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "x", version: "1.0.0", scripts: { start: "node index.js", test: "node --test" }, main: "index.js" }));
  fs.writeFileSync(path.join(dir, "README.md"), "# x");
  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules/\n.env");
  fs.writeFileSync(path.join(dir, "index.js"), "console.log('hi')");
  const r = runDoctor({ cwd: dir });
  process.exitCode = 0;
  assert.equal(r.ok, false);
  assert.ok(r.issues.some((i) => /node_modules missing/.test(i.title)));
});

test("runDoctor passes a healthy project", () => {
  const dir = mkTmp();
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "x", version: "1.0.0", description: "d", scripts: { start: "node index.js", test: "node --test" }, main: "index.js" }));
  fs.writeFileSync(path.join(dir, "README.md"), "# x");
  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules/\n.env");
  fs.writeFileSync(path.join(dir, "index.js"), "console.log('hi')");
  fs.mkdirSync(path.join(dir, "node_modules"));
  fs.writeFileSync(path.join(dir, "package-lock.json"), "{}");
  const r = runDoctor({ cwd: dir });
  process.exitCode = 0;
  assert.equal(r.ok, true);
  assert.equal(r.issues.filter((i) => i.severity === "high").length, 0);
});
