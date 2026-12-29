// Checks on the skills' files: each can be loaded, its links lead somewhere, and nothing private is in the repository.
// Run with: node --test   (from the top of this repository)

import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const top = join(dirname(fileURLToPath(import.meta.url)), "..");
const market = JSON.parse(readFileSync(join(top, ".claude-plugin", "marketplace.json"), "utf8"));

const skills = market.plugins.flatMap((plugin) => {
  const folder = join(top, plugin.source, "skills");
  return readdirSync(folder).map((name) => ({ name, folder: join(folder, name) }));
});
const markdown = (folder) =>
  readdirSync(folder, { recursive: true }).filter((file) => file.endsWith(".md")).map((file) => join(folder, file));

test("each plugin's entry and manifest carry the same name", () => {
  for (const plugin of market.plugins) {
    const manifest = JSON.parse(readFileSync(join(top, plugin.source, ".claude-plugin", "plugin.json"), "utf8"));
    assert.equal(manifest.name, plugin.name);
  }
});

for (const { name, folder } of skills) {
  test(`${name}: has its folder's name and a description`, () => {
    const front = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(join(folder, "SKILL.md"), "utf8"));
    assert.ok(front, "no front matter");
    assert.equal(/^name: "(.+)"$/m.exec(front[1])?.[1], name);
    const description = /^description: "(.+)"$/m.exec(front[1])?.[1] ?? "";
    assert.ok(description.length > 0 && description.length <= 1024);
  });

  test(`${name}: links to files that exist`, () => {
    for (const file of markdown(folder)) {
      // A fenced block is a template for a project's own file, so its links lead somewhere in that project.
      const text = readFileSync(file, "utf8").replace(/^```[\s\S]*?^```/gm, "");
      for (const [, link] of text.matchAll(/\]\((?!https?:|#)([^)#\s]+)[^)]*\)/g)) {
        assert.ok(existsSync(join(dirname(file), link)), `${file}: ${link}`);
      }
    }
  });

  test(`${name}: says how far it has been tried, and is named in the README`, () => {
    assert.match(readFileSync(join(folder, "SKILL.md"), "utf8"), /has been tried|Not tried yet/);
    assert.ok(readFileSync(join(top, "README.md"), "utf8").includes(`\`${name}\``), "not in the README's table");
  });

  test(`${name}: names only skills that exist`, () => {
    const names = new Set(skills.map((skill) => skill.name));
    for (const file of markdown(folder)) {
      for (const [, before, after] of readFileSync(file, "utf8").matchAll(/`([a-z]+(?:-[a-z]+){1,3})` skill|skill `([a-z]+(?:-[a-z]+){1,3})`/g)) {
        assert.ok(names.has(before ?? after), `${file}: ${before ?? after}`);
      }
    }
  });
}

test("the list of private names can come from a file outside the repository", () => {
  const folder = mkdtempSync(join(tmpdir(), "words-"));
  const list = join(folder, "list");
  writeFileSync(list, "prototype pages\n");
  const env = { ...process.env, PRIVATE_WORDS_FILE: list };
  delete env.PRIVATE_WORDS;
  const run = spawnSync(process.execPath, [join(top, "scripts", "check-private.mjs")], { cwd: top, encoding: "utf8", env });
  rmSync(folder, { recursive: true });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /line 1 of the list/);
});

test("the files hold nothing private that the general patterns can see", () => {
  const run = spawnSync(process.execPath, [join(top, "scripts", "check-private.mjs")], { cwd: top, encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
});

test("the check fails on a private name, without printing it", () => {
  const run = spawnSync(process.execPath, [join(top, "scripts", "check-private.mjs")], {
    cwd: top, encoding: "utf8", env: { ...process.env, PRIVATE_WORDS: "# a comment\nprototype pages" },
  });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /line 2 of the list/);
  assert.doesNotMatch(run.stderr, /prototype pages/i);
});
