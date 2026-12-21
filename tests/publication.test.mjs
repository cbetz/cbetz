// Run against a built site with BASE_URL=http://localhost:3000 node --test
import assert from "node:assert/strict";
import test from "node:test";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const canonical = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cbetz.com";
const pairs = [
  ["verify-fhir-writes-after-rejection", "last-ehr"],
  ["syncing-lego-video-and-3d", "set-by-step"],
  ["pixel-media-trolley-tracks", "pixel-media"],
  ["edit-confluence-pages-in-markdown", "confluence-agent-cli"],
];

async function read(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("published articles and projects are discoverable together", async (t) => {
  const [sitemap, rss, index] = await Promise.all(
    ["/sitemap.xml", "/feed.xml", "/llms.txt"].map(read)
  );
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(pages).size, pages.length, "duplicate sitemap URL");

  for (const url of pages) {
    const path = new URL(url).pathname;
    if (path.startsWith("/blog/")) {
      assert.ok(rss.includes(`<link>${url}</link>`), `Missing from RSS: ${url}`);
      const [html, md] = await Promise.all([read(path), read(path + "/raw.md")]);
      assert.equal(html.match(/<h1\b/g)?.length, 1, path);
      assert.equal(md.match(/^# /gm)?.length, 1, path + "/raw.md");
    }
    if (/^\/(blog|portfolio)\//.test(path)) {
      assert.ok(index.includes(`](${url})`), `Missing from llms.txt: ${url}`);
    }
  }

  for (const [article, project] of pairs) {
    await t.test(project, async () => {
      const post = `/blog/${article}`;
      const work = `/portfolio/${project}`;
      for (const [path, related] of [[post, work], [work, post]]) {
        const url = canonical + path;
        assert.ok(pages.includes(url), url);
        const [html, markdown] = await Promise.all([read(path), read(path + "/raw.md")]);
        assert.ok(html.includes(`href="${related}"`), `${path} should link to ${related}`);
        assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
        assert.ok(markdown.includes(`url: ${url}`), url);
        assert.ok(!html.includes('name="robots" content="noindex'), url);
      }
    });
  }
});
