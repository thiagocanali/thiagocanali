import assert from "node:assert/strict";
import { test } from "node:test";
import { curatedProjects, getCuratedProject } from "../src/lib/content/curated-projects";

test("curated portfolio exposes unique, safe, public repository links", () => {
  assert.ok(curatedProjects.length >= 3);
  assert.equal(new Set(curatedProjects.map((project) => project.slug)).size, curatedProjects.length);
  for (const project of curatedProjects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(project.title.trim().length > 0);
    assert.ok(project.description.trim().length > 0);
    assert.ok(project.stage.trim().length > 0);
    assert.ok(project.stack.trim().length > 0);
    const url = new URL(project.href);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname, "github.com");
    assert.equal(url.username, "");
    assert.equal(url.password, "");
    assert.ok(url.pathname.startsWith("/thiagocanali/"));
    assert.equal(getCuratedProject(project.slug), project);
  }
});

test("unknown project slugs are never synthesized", () => {
  assert.equal(getCuratedProject("unknown-project"), undefined);
  assert.equal(getCuratedProject("bad/slug"), undefined);
});
