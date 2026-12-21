import { draftMode } from "next/headers";
import { getPortfolioItemAndMorePortfolioItems } from "@/lib/api";
import { richTextToMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export async function GET(_req: Request, { params }: { params: Params }) {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const { post } = await getPortfolioItemAndMorePortfolioItems(slug, preview);
  if (!post) return new Response("Not found", { status: 404 });

  const url = `${SITE_URL}/portfolio/${post.slug}`;
  const body = [
    "---",
    `title: ${JSON.stringify(post.title)}`,
    `date: ${post.date}`,
    post.modified && `modified: ${post.modified}`,
    'author: "Chris Betz"',
    post.role && `role: ${JSON.stringify(post.role)}`,
    post.tags?.length ? `tags: ${JSON.stringify(post.tags)}` : null,
    post.link && `external: ${post.link}`,
    post.repo && `repository: ${post.repo}`,
    `url: ${url}`,
    "---",
    "",
    `# ${post.title}`,
    "",
    `_${post.excerpt}_`,
    "",
    ...(post.highlights?.length
      ? ["## Highlights", "", ...post.highlights.map((text) => `- ${text}`), ""]
      : []),
    richTextToMarkdown(post.content.json),
  ].filter((line) => line != null).join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": preview ? "private, no-store" : "public, max-age=3600, s-maxage=3600",
      Link: `<${url}>; rel="canonical"`,
    },
  });
}
