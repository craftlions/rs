import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { rustCrates, targets } from "./third-party.ts";

const manifests = {
  addon: '[dependencies]\nused = { path = "../used" }',
  // `unused?/extra` puts `unused` into Cargo.lock without turning it on.
  used: '[dependencies]\nunused = { path = "../unused", optional = true }\n[features]\ndefault = ["unused?/extra"]',
  unused: "[features]\nextra = []",
};

test("rustCrates leaves out optional crates that no enabled feature turns on", async (t) => {
  const cwd = process.cwd();
  const workspace = mkdtempSync(join(tmpdir(), "third-party-"));
  t.after(() => {
    process.chdir(cwd);
    rmSync(workspace, { recursive: true });
  });
  for (const [name, manifest] of Object.entries(manifests)) {
    mkdirSync(join(workspace, name, "src"), { recursive: true });
    writeFileSync(join(workspace, name, "src/lib.rs"), "");
    writeFileSync(
      join(workspace, name, "Cargo.toml"),
      `[package]\nname = "${name}"\nversion = "1.0.0"\nedition = "2024"\n${manifest}\n`,
    );
  }
  process.chdir(join(workspace, "addon"));
  execFileSync("cargo", ["generate-lockfile", "--offline"], { stdio: "pipe" });

  const { crates } = await rustCrates(targets["linux-x64-gnu"]);

  assert.deepEqual(
    crates.map((crate) => crate.name),
    ["used"],
  );
});
