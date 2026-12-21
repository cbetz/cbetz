import Image from "next/image";
import Link from "next/link";
import Container from "@/components/container";
import { pageMetadata } from "@/lib/page-metadata";
import ContactEmail from "@/components/contact-email";
import ExperienceTimeline from "@/components/experience-timeline";
import JsonLd from "@/components/json-ld";
import { profilePageSchema } from "@/lib/schema";
import { ALTITUDE_URL, PROFILE_IMAGE_URL, SOCIAL_LINKS } from "@/lib/site";

const DESCRIPTION =
  "Chris Betz leads engineering at Altitude. Read about his work in healthcare AI, two CTO roles, education at Lehigh and side projects in Media, PA.";

export const metadata = pageMetadata(
  "/about",
  "About – Healthcare engineering leadership",
  DESCRIPTION
);

const QA = [
  {
    q: "Who is Chris Betz?",
    a: "Chris Betz (also known as Christopher Betz) is a software engineer and engineering leader with two decades in healthcare technology, currently Head of Engineering at Altitude.",
  },
  {
    q: "What does Chris Betz do?",
    a: "He leads engineering, data, security, and applied-AI strategy at Altitude, whose clinical intelligence platform helps primary care clinicians manage chronic conditions. Before Altitude he was CTO of aptihealth and of New Ocean Health.",
  },
  {
    q: "Where is Chris Betz based?",
    a: "The Philadelphia area (Media, Pennsylvania), working remotely.",
  },
  {
    q: "Where did Chris Betz study?",
    a: "Lehigh University, where he earned a B.S. in Computer Engineering.",
  },
];

export default function AboutPage() {
  return (
    <Container>
      <JsonLd data={profilePageSchema("/about")} />
      <div className="pt-4 md:pt-8">
        <div className="flex items-center gap-5">
          <Image
            src={PROFILE_IMAGE_URL}
            alt="Chris Betz"
            width={120}
            height={120}
            priority
            className="size-20 shrink-0 rounded-full object-cover object-top ring-1 ring-hairline md:size-24"
          />
          <div>
            <p className="eyebrow mb-1">About</p>
            <h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
              Chris Betz
            </h1>
            <p className="mt-1 text-muted-foreground">
              Head of Engineering at{" "}
              <Link
                href={ALTITUDE_URL}
                target="_blank"
                rel="noreferrer"
                className="u-link text-foreground"
              >
                Altitude
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-5 text-base leading-relaxed md:text-lg">
          <p>
            I&apos;m Chris Betz. I lead engineering at{" "}
            <Link
              href={ALTITUDE_URL}
              target="_blank"
              rel="noreferrer"
              className="u-link"
            >
              Altitude
            </Link>
            , where we build clinical intelligence software for chronic
            condition management: AI that helps primary care teams manage
            conditions like hypertension, diabetes, and heart failure, and
            extends their reach between visits.
          </p>
          <p>
            I&apos;ve spent two decades building healthcare software. I started
            as an engineer at Take Care Health (acquired by Walgreens), spent
            nine years as CTO of New Ocean Health building an engineering org
            and product suite from scratch, led engineering at Brightside
            Health, and was CTO of aptihealth before joining Altitude. The
            thread runs straight through: hard, regulated problems where the
            software has to actually work.
          </p>
          <p>
            I care about small teams that own their outcomes, and I treat AI as
            a tool aimed at real problems, not a demo. In healthcare,
            correctness and trust matter more than almost anywhere else, so I
            put as much energy into evaluation, security, and governance as into
            shipping.
          </p>
          <p>
            I live in Media, Pennsylvania, just outside Philadelphia. I studied
            Computer Engineering at{" "}
            <Link
              href="https://www.lehigh.edu"
              target="_blank"
              rel="noreferrer"
              className="u-link"
            >
              Lehigh University
            </Link>
            . My interest in gluten-free living inspired a few of my earliest
            side projects.
          </p>
          <p>
            Lately I’ve been working on{" "}
            <Link href="/portfolio/set-by-step" className="u-link">
              Set by Step
            </Link>
            , a library of interactive LEGO® building guides, and{" "}
            <Link href="/portfolio/pixel-media" className="u-link">
              Pixel Media
            </Link>
            , a pixel art map of my town, down to the trolley on State Street.
          </p>
        </div>

        <section className="mt-14">
          <h2 className="eyebrow mb-5">Experience</h2>
          <ExperienceTimeline />
        </section>

        <section className="mt-14">
          <h2 className="eyebrow mb-5">In brief</h2>
          <dl className="space-y-5">
            {QA.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-medium">{q}</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14">
          <h2 className="eyebrow mb-4">Elsewhere</h2>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer me"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-5" aria-hidden />
                  <span className="text-sm">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Prefer email?{" "}
            <ContactEmail className="u-link text-foreground" />
            <span aria-hidden> · </span>
            Need a resume?{" "}
            <Link href="/resume" className="u-link text-foreground">
              Printable version
            </Link>
          </p>
        </section>
      </div>
    </Container>
  );
}
