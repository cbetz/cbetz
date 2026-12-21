import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ALTITUDE_URL, PROFILE_IMAGE_URL, SOCIAL_LINKS } from "@/lib/site";

export default function Hero() {
  return (
    <section className="flex flex-col-reverse items-start gap-8 pt-4 md:flex-row md:items-center md:justify-between md:gap-12 md:pt-8">
      <div className="flex-1 space-y-5">
        <h1 className="animate-in fade-in slide-in-from-bottom-2 font-serif text-4xl font-semibold leading-[1.05] tracking-tight duration-500 md:text-[3rem]">
          Chris Betz
        </h1>
        <div className="animate-in fade-in slide-in-from-bottom-2 space-y-2 delay-100 duration-500">
          <p className="text-lg leading-snug md:text-xl">
            Head of Engineering at{" "}
            <Link
              href={ALTITUDE_URL}
              target="_blank"
              rel="noreferrer"
              className="u-link font-medium"
            >
              Altitude
            </Link>
            , building AI tools for primary care teams.
          </p>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I’ve spent two decades building healthcare software and leading
            engineering teams. I live in Media, Pennsylvania, just outside
            Philadelphia.
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            I was CTO at aptihealth and New Ocean Health and led a team of
            30+ engineers at Brightside Health.{" "}
            <Link href="/about" className="u-link text-foreground">
              More about me
            </Link>
          </p>
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-2 flex flex-wrap items-center gap-5 pt-1 delay-200 duration-500">
          <Button asChild className="h-10 px-5">
            <Link href="/#contact">Get in touch</Link>
          </Button>
          <Link href="#side-projects" className="u-link text-sm font-medium">
            Recent projects
          </Link>
          <ul className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer me"
                  aria-label={label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="animate-in fade-in zoom-in-95 shrink-0 duration-700">
        <Image
          src={PROFILE_IMAGE_URL}
          alt="Chris Betz"
          width={240}
          height={240}
          priority
          className="size-32 rounded-full object-cover object-top ring-1 ring-hairline md:size-44"
        />
      </div>
    </section>
  );
}
