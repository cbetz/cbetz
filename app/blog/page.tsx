import { draftMode } from "next/headers";
import Container from "@/components/container";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/json-ld";
import RecentPosts from "@/components/recent-posts";
import { getAllPosts } from "@/lib/api";
import { collectionPageSchema } from "@/lib/schema";

const DESCRIPTION =
  "Chris Betz writes about testing AI agents, FHIR, interactive 3D building guides, pixel art maps and tools for software developers.";

export const metadata = pageMetadata(
  "/blog",
  "Engineering notes on AI, healthcare and 3D graphics",
  DESCRIPTION
);

export default async function BlogIndex() {
  const { isEnabled: preview } = await draftMode();
  const allPosts = await getAllPosts(preview);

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
          Engineering notes
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
          How I test AI agents, make 3D building guides and draw a map of
          my town.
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
      <a href="/feed.xml" className="u-link mt-8 inline-block text-sm">
        Subscribe via RSS
      </a>
    </Container>
  );
}
