import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { EnrichedPortfolioItem } from "@/lib/types";

function yearOf(item: EnrichedPortfolioItem): string | null {
  if (item.year) return item.year;
  if (item.date) return new Date(item.date).getFullYear().toString();
  return null;
}

function WorkRow({ item }: { item: EnrichedPortfolioItem }) {
  const year = yearOf(item);
  const meta = [item.category, year].filter(Boolean).join(" · ");
  const subtitle = item.oneLiner ?? item.excerpt;
  return (
    <li className="reveal">
      <Link
        href={`/portfolio/${item.slug}`}
        className="group -mx-3 flex flex-col gap-1 rounded-md px-3 py-4 transition-colors hover:bg-wash sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <div className="min-w-0">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="truncate">{item.title}</span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </span>
          {subtitle && (
            <span className="mt-0.5 block text-sm text-muted-foreground">
              {subtitle}
            </span>
          )}
        </div>
        {meta && (
          <span className="shrink-0 font-mono text-xs uppercase tracking-wide tabular-nums text-muted-foreground">
            {meta}
          </span>
        )}
      </Link>
    </li>
  );
}

export default function WorkList({
  items,
}: {
  items: EnrichedPortfolioItem[];
}) {
  if (items.length === 0) return null;
  // Projects with a dedicated action can be tried directly or read about.
  const previews = items.filter((item) => item.coverImage && item.action);
  const rows = items.filter((item) => !previews.includes(item));
  return (
    <>
      {previews.length > 0 && (
        <ul className="mb-5 grid gap-8 border-b border-hairline pb-7 sm:grid-cols-2 sm:gap-6">
          {previews.map(({ slug, title, coverImage, oneLiner, action, link }) => (
            <li key={slug} className="reveal flex flex-col items-start">
              <Link href={`/portfolio/${slug}`} className="group block flex-1">
                {coverImage && (
                  <Image
                    src={coverImage.url}
                    alt={coverImage.alt ?? ""}
                    width={coverImage.width}
                    height={coverImage.height}
                    sizes="(min-width: 640px) 300px, calc(100vw - 48px)"
                    className="aspect-[16/9] w-full rounded-lg object-cover ring-1 ring-hairline"
                  />
                )}
                <span className="mt-4 flex items-center gap-2 font-serif text-xl font-semibold tracking-tight">
                  {title}
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.75}
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {oneLiner}
                </span>
              </Link>
              {link && (
                <a
                  href={link}
                  data-launch={slug}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link mt-3 inline-flex items-center gap-1 text-sm font-medium"
                >
                  {action}
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      {rows.length > 0 && (
        <ul className="divide-y divide-hairline">
          {rows.map((item) => (
            <WorkRow key={item.slug} item={item} />
          ))}
        </ul>
      )}
    </>
  );
}
