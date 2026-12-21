import type { MetadataRoute } from "next";
import { getAllPortfolioItems, getAllPostsWithSlug } from "@/lib/api";
import { withoutMovedPosts } from "@/lib/moved";
import { PROFILE_MODIFIED } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, items] = await Promise.all([
    getAllPostsWithSlug(),
    getAllPortfolioItems(false),
  ]);

  const livePosts = withoutMovedPosts(posts);
  const postRoutes = livePosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));
  const portfolioRoutes = items.map((item) => ({
    url: `${SITE_URL}/portfolio/${item.slug}`,
    lastModified: new Date(item.modified ?? item.date),
  }));

  // Indexes change when their content changes. A project update shouldn't
  // change the reported modification date of a profile or a blog post.
  const latest = (dates: Date[]) =>
    dates.length ? new Date(Math.max(...dates.map((date) => date.getTime()))) : undefined;
  const writing = postRoutes.map((route) => route.lastModified);
  const work = portfolioRoutes.map((route) => route.lastModified);
  return [
    { url: `${SITE_URL}/`, lastModified: latest([new Date(PROFILE_MODIFIED), ...writing, ...work]) },
    { url: `${SITE_URL}/about`, lastModified: PROFILE_MODIFIED },
    { url: `${SITE_URL}/portfolio`, lastModified: latest(work) },
    { url: `${SITE_URL}/blog`, lastModified: latest(writing) },
    { url: `${SITE_URL}/resume`, lastModified: PROFILE_MODIFIED },
    { url: `${SITE_URL}/now`, lastModified: "2026-12-20" },
    ...postRoutes,
    ...portfolioRoutes,
  ];
}
