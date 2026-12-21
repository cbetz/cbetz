import { heading, link, paragraph, richText } from "./rich-text";
import type { PortfolioItem, ProjectMeta } from "./types";

// These entries ship with the site, including their images and full text.
// They take precedence over older Contentful entries with the same slug.
type CaseStudy = ProjectMeta & Pick<PortfolioItem, "date" | "content">;

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "set-by-step": {
    title: "Set by Step",
    pageTitle: "Set by Step – Interactive LEGO® building guides",
    oneLiner: "Follow a LEGO® build piece by piece in video or interactive 3D.",
    blurb:
      "I built Set by Step to turn LEGO® instruction booklets into videos and interactive 3D guides. Pause at any step and rotate the model to see where the next piece goes.",
    category: "Web app",
    year: "2026",
    date: "2026-12-20T00:00:00-05:00",
    role: "Solo build",
    stack: ["Python", "LDraw", "Metal", "three.js", "FFmpeg"],
    featured: false,
    link: "https://setbystep.com/",
    action: "Browse the guides",
    coverImage: {
      url: "/projects/set-by-step.webp",
      width: 2240,
      height: 1400,
      alt: "The completed red fire truck from Set by Step, with its black ladder folded over the cab.",
    },
    content: richText(
      heading("How does the ladder fold?"),
      paragraph(
        "Watch the ",
        link("two-minute Fire Truck build", "https://setbystep.com/sets/60482/watch"),
        " or jump to ",
        link("step 26", "https://setbystep.com/sets/60482#/sets/60482/build/26"),
        ". The bottom rung snaps into two clips before the ladder tips toward the cab. From the front, it’s easy to miss the hinge. Switch to 3D and turn the truck around to see how the pieces fit."
      ),
      "A printed diagram shows where a part ends up. The bit I wanted to see was how it got there.",
      heading("One timeline for two views"),
      "I start with the instruction booklet and a parts inventory. My tools match the diagrams to 3D parts and check whether each piece can move into place without passing through another brick. I review uncertain placements before publishing a guide.",
      paragraph(
        "Each placement has a frame number. That keeps the video, the click of a brick and the interactive guide in sync. You can switch views without losing your place, whether you’re following the 28-step truck or ",
        link("all 1,658 steps of Godzilla", "https://setbystep.com/sets/21375"),
        "."
      ),
      paragraph(
        "Set by Step is an independent fan project with no affiliation with the LEGO Group. The ",
        link("Fire Truck credits", "https://media.setbystep.com/library/60482/credits.txt"),
        " list the LDraw part designers and other contributors."
      )
    ),
  },
  "pixel-media": {
    title: "Pixel Media",
    pageTitle: "Pixel Media – A live pixel art map of Media, PA",
    oneLiner: "Explore Media, Pennsylvania, in pixel art with live SEPTA vehicles and weather.",
    blurb:
      "Pixel Media is my isometric pixel art map of Media, Pennsylvania. I used public data to draw the town in 3D, then added live transit and weather.",
    category: "Web app",
    year: "2026",
    date: "2026-11-26T00:00:00-05:00",
    modified: "2026-12-20",
    role: "Map adaptation",
    stack: ["Python", "three.js", "Qwen-Image-Edit-2511", "OpenSeadragon", "Cloudflare Pages"],
    featured: false,
    link: "https://media.cbetz.com/viewer/",
    action: "Explore the map",
    repo: "https://github.com/cbetz/pixel-media",
    coverImage: {
      url: "/projects/pixel-media.jpg",
      width: 1200,
      height: 630,
      alt: "The Delaware County Courthouse and the blocks around State Street in Media, Pennsylvania, in isometric pixel art.",
    },
    content: richText(
      heading("A trolley on State Street"),
      paragraph(
        "Start at the ",
        link("Delaware County Courthouse", "https://media.cbetz.com/viewer/#p=delaware-county-courthouse"),
        " and head south to State Street. If a trolley comes through, tap it to see where it’s going and how late it’s running. You can also search for 34 public places, including the ",
        link("Media Theatre", "https://media.cbetz.com/viewer/#p=media-theatre"),
        ", and share a link to any of them."
      ),
      "The map uses SEPTA’s latest reports for trolleys, buses and trains. Rain and snow follow the weather station at Philadelphia International Airport, about nine miles away. The map only checks those feeds while someone is looking at it.",
      heading("Putting the rails back"),
      paragraph(
        "I started with Stephen Stirling’s MIT-licensed ",
        link("Pixel Philly", "https://github.com/sstirling/pixel-philly"),
        " and used its code, camera and rendering method to draw my town. I combined building footprints and LiDAR measurements into a 3D scene with 3,002 buildings and 18,891 trees."
      ),
      paragraph(
        "An AI image model redrew the scene as pixel art. It also erased stretches of water and cut the trolley tracks short. I used the underlying map data to put them back. Other details, like the windows and storefronts, are still the model’s interpretation. The ",
        link("map credits", "https://media.cbetz.com/viewer/about"),
        " explain where the data comes from and how the drawing works."
      )
    ),
  },
};
