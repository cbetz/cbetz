"use client";

import { Analytics, track, type BeforeSend } from "@vercel/analytics/react";
import { useEffect } from "react";

// Retain campaign attribution on page views. Custom events need only the
// source page and a short label, never the destination URL or email address.
const beforeSend: BeforeSend = (event) => {
  if (event.type !== "event") return event;
  const url = new URL(event.url);
  return { ...event, url: url.origin + url.pathname };
};

function recordClick(event: MouseEvent) {
  if (event.button !== (event.type === "auxclick" ? 1 : 0)) return;
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return;

  if (link.protocol === "mailto:") {
    track("Contact click", { channel: "email" });
  } else if (link.hostname === "www.linkedin.com" && link.relList.contains("me")) {
    track("Contact click", { channel: "LinkedIn" });
  } else if (link.hostname === "github.com") {
    const kind = link.pathname === "/cbetz" ? "profile" : "source";
    track("GitHub visit", { kind });
  } else if (link.dataset.launch) {
    track("Project launch", { project: link.dataset.launch });
  } else if (link.hostname === "setbystep.com" && link.pathname.startsWith("/sets/")) {
    track("Project launch", { project: "set-by-step" });
  } else if (link.hostname === "media.cbetz.com" && link.pathname === "/viewer/") {
    track("Project launch", { project: "pixel-media" });
  } else if (link.origin === location.origin && link.pathname === "/resume") {
    track("Resume click");
  }
}

export default function SiteAnalytics() {
  useEffect(() => {
    // One listener per activation type also covers client-side navigations,
    // keyboard activation and middle clicks without delaying navigation.
    document.addEventListener("click", recordClick, true);
    document.addEventListener("auxclick", recordClick, true);
    return () => {
      document.removeEventListener("click", recordClick, true);
      document.removeEventListener("auxclick", recordClick, true);
    };
  }, []);

  return <Analytics beforeSend={beforeSend} />;
}
