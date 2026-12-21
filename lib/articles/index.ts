import { PROFILE_IMAGE_URL } from "../site";
import type { Post } from "../types";
import { article as confluence } from "./confluence";
import { article as lastEhr } from "./last-ehr";
import { articles as visualProjects } from "./visual-projects";

export const ARTICLES: Post[] = [lastEhr, ...visualProjects, confluence].map(
  (article) => ({
    ...article,
    date: "2026-12-20",
    author: { name: "Chris Betz", picture: { url: PROFILE_IMAGE_URL } },
  })
);
