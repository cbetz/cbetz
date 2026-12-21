import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/container";
import { pageMetadata } from "@/lib/page-metadata";
import ContactEmail from "@/components/contact-email";

const DESCRIPTION =
  "What Chris Betz is building at Altitude, plus two side projects, Set by Step’s interactive LEGO® guides and Pixel Media’s live map of Media, PA.";

export const metadata = pageMetadata(
  "/now",
  "What I’m working on now",
  DESCRIPTION
);

const LAST_UPDATED = "December 2026";

const SECTIONS: { heading: string; body: ReactNode }[] = [
  {
    heading: "Building",
    body: "I lead engineering at Altitude. My team builds AI tools for primary care, evaluates how they perform and connects them to electronic health records through Epic, athenahealth and SMART on FHIR.",
  },
  {
    heading: "Thinking about",
    body: (
      <>
        When an AI assistant proposes a change to a patient chart, what does
        a clinician need to see before approving it? I’ve been exploring that
        question with{" "}
        <Link href="/portfolio/last-ehr" className="u-link text-foreground">
          Last EHR
        </Link>
        .
      </>
    ),
  },
  {
    heading: "Set by Step",
    body: (
      <>
        I started with a PDF and a question. Could I turn a set of LEGO®
        instructions into a video that shows each piece going into place?{" "}
        <Link href="/portfolio/set-by-step" className="u-link text-foreground">
          Set by Step
        </Link>{" "}
        now lets you pause the video and turn the model around in 3D without
        losing your spot.
      </>
    ),
  },
  {
    heading: "Pixel Media",
    body: (
      <>
        I’ve been adding places to{" "}
        <Link href="/portfolio/pixel-media" className="u-link text-foreground">
          Pixel Media
        </Link>
        , my pixel art map of Media, Pennsylvania. You can search for the
        courthouse, the library or the theatre and send someone a link that
        opens right there.
      </>
    ),
  },
];

export default function NowPage() {
  return (
    <Container>
      <header className="pt-4 md:pt-8">
        <p className="eyebrow mb-2">Now</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
          What I&apos;m doing now
        </h1>
        <p className="mt-2 text-sm tabular-nums text-muted-foreground">
          Last updated {LAST_UPDATED}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {SECTIONS.map(({ heading, body }) => (
          <section key={heading}>
            <h2 className="text-lg font-semibold tracking-tight">{heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-lg font-semibold tracking-tight">Open to</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Hiring great engineers, collaborating on hard healthcare problems,
            and the occasional advising conversation. Reach me at{" "}
            <ContactEmail className="u-link text-foreground" /> or on{" "}
            <a
              href="https://www.linkedin.com/in/christopherbetz"
              target="_blank"
              rel="noreferrer me"
              className="u-link"
            >
              LinkedIn
            </a>
            .
          </p>
        </section>
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        This is a{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noreferrer"
          className="u-link"
        >
          /now page
        </a>
        .
      </p>
    </Container>
  );
}
