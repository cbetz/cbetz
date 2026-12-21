import type { Document } from "@contentful/rich-text-types";

export type ContentfulAsset = {
  url: string;
  width: number;
  height: number;
  alt?: string;
  blurDataURL?: string;
};

export type Author = {
  name: string;
  picture: { url: string };
};

export type Post = {
  slug: string;
  title: string;
  // Optional: fallback content and cover-less items render gracefully.
  coverImage?: ContentfulAsset;
  date: string;
  author: Author;
  excerpt: string;
  content: { json: Document };
};

export type PortfolioItem = Post & {
  tags: string[] | null;
  link: string | null;
};

export type ProjectCategory =
  | "Healthcare AI"
  | "Developer tool"
  | "Web app"
  | "Mobile app";

// Curated fields override the CMS where a project has a local write-up.
export type ProjectMeta = {
  title: string;
  pageTitle?: string;
  date?: string;
  modified?: string;
  coverImage?: ContentfulAsset;
  content?: Post["content"];
  action?: string;
  oneLiner: string;
  blurb: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string[];
  highlights?: string[];
  featured: boolean;
  link?: string | null;
  repo?: string | null;
};

export type EnrichedPortfolioItem = PortfolioItem & Partial<ProjectMeta>;
