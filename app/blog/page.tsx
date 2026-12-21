import { draftMode } from "next/headers";
import Container from "@/components/container";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/json-ld";
import RecentPosts from "@/components/recent-posts";
import { getAllPostsForHome } from "@/lib/api";
import { withoutMovedPosts } from "@/lib/moved";
import { collectionPageSchema } from "@/lib/schema";

const DESCRIPTION =
  "Engineering articles by Chris Betz on testing AI agents, calculating electricity bills from utility tariffs and building mobile apps with AWS Amplify.";

export const metadata = pageMetadata(
  "/blog",
  "Engineering notes on AI agents and software",
  DESCRIPTION
);

export default async function BlogIndex() {
  const { isEnabled: preview } = await draftMode();
  const allPosts = withoutMovedPosts(await getAllPostsForHome(preview));

  return (
    <Container>
      <JsonLd
        data={collectionPageSchema({
          name: "Writing by Chris Betz",
          path: "/blog",
          description: DESCRIPTION,
        })}
      />
      <header className="pt-4 md:pt-8">
        <p className="eyebrow mb-2">Writing</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
          Writing
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
          What I learned testing AI browser agents, calculating electricity
          bills and building mobile apps.
        </p>
      </header>
      <div className="mt-10 md:mt-12">
        {allPosts.length === 0 ? (
          <p className="leading-relaxed text-muted-foreground">
            New writing is in progress. Until it lands here, I&apos;m most
            active on{" "}
            <a
              href="https://www.linkedin.com/in/christopherbetz"
              target="_blank"
              rel="noreferrer me"
              className="u-link text-foreground"
            >
              LinkedIn
            </a>
            .
          </p>
        ) : (
          <RecentPosts posts={allPosts} showExcerpt />
        )}
      </div>
    </Container>
  );
}
