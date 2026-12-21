import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
      type: "website",
      url: path,
      siteName: "cbetz.com",
      locale: "en_US",
      images: [{
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Chris Betz, Head of Engineering at Altitude",
      }],
    },
  };
}
