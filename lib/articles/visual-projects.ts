import { CASE_STUDIES } from "../case-studies";
import { code, heading, link, paragraph, richText } from "../rich-text";

export const articles = [
  {
    slug: "syncing-lego-video-and-3d",
    coverImage: CASE_STUDIES["set-by-step"].coverImage,
    title: "Keeping LEGO® build videos, sound and 3D guides in sync",
    excerpt:
      "The Fire Truck ladder clicks into place at frame 2,364. Here’s how I use that one number to time the sound and keep your place when you switch views.",
    content: richText(
      paragraph(
        "Watch ",
        link("step 26 of the Fire Truck", "https://setbystep.com/sets/60482#/sets/60482/build/26"),
        " with the sound on. The ladder comes down upright, its bottom rung clicks into two clips, then the whole thing tips toward the cab. If you’re building along and can’t see the clips, you can pause, switch to 3D and turn the truck around."
      ),
      "When I started Set by Step, I wanted to turn a PDF into a build video. That ladder is a good example of why the video and the guide need different levels of detail. The sound has to land at the instant of contact. The person turning the model around just needs to stay on step 26.",
      heading("Where the click goes"),
      paragraph(
        "I keep the timing in whole video frames. In the ",
        link("Fire Truck placement log", "https://media.setbystep.com/library/60482/placements.csv"),
        ", look for element 4521681. The ladder starts moving at frame 2,342 and seats at frame 2,364. At 24 frames per second, that puts the click at exactly 98.5 seconds."
      ),
      paragraph(
        "The stereo mix runs at 44,100 samples per second per channel. I calculate each sound’s position from its contact frame using ",
        code("round(frame × 44100 / 24)"),
        ". For the ladder, that’s sample 4,343,850. The recording starts a little earlier so the sharp part of the click lands there."
      ),
      "The order of operations matters. One frame lasts 1,837.5 audio samples. If I rounded that to 1,838 first and added it up for 2,364 frames, the click would land 1,182 samples late. That’s almost 27 milliseconds of drift in a two-minute build.",
      heading("Where the builder goes"),
      paragraph(
        "The ",
        link("guide data", "https://media.setbystep.com/library/60482/guide.json"),
        " puts the start of step 26 at frame 2,282. Step 27 starts at 2,430. During playback I multiply the video time by 24 and use a binary search to find the last step that’s started. That works even if you scrub straight to the ladder."
      ),
      "Switching to 3D pauses the film and opens the model for that step. Switching back replays the step from the beginning. I want you to see the rung go into both clips again, even if you paused just after the click.",
      paragraph(
        "Set by Step is an independent fan project unaffiliated with the LEGO Group. The ",
        link("Fire Truck credits", "https://media.setbystep.com/library/60482/credits.txt"),
        " include the LDraw contributors and byjoshberry’s brick recordings."
      )
    ),
  },
  {
    slug: "pixel-media-trolley-tracks",
    coverImage: CASE_STUDIES["pixel-media"].coverImage,
    title: "Restoring State Street’s trolley tracks in Pixel Media",
    excerpt:
      "An image model left 405 meters of track out of my pixel art map of Media, Pennsylvania. I repaired the gaps by comparing the drawing to the original 3D render.",
    content: richText(
      paragraph(
        "Zoom in on ",
        link("this stretch of State Street", "https://media.cbetz.com/viewer/#x=3310&y=2968&z=3.000"),
        " in Pixel Media. See the two rows of dark dots running down the street? In one version of the map, the trolley would have run out of track before it reached the end of the line."
      ),
      paragraph(
        "I built Pixel Media on Stephen Stirling’s ",
        link("Pixel Philly", "https://github.com/sstirling/pixel-philly"),
        ". I used his code and camera setup to render a 3D model of my town, then had an image model redraw it as pixel art. The original render had rails all the way down State Street. The model kept the eastern 718 meters and turned the last 405 meters into plain asphalt."
      ),
      heading("When should a rail disappear?"),
      "I already had the route from OpenStreetMap. I could draw two lines along it, but the camera looks down at an angle. In places, a tree or the edge of a roof hides the street. A continuous line would take the trolley right across the treetops.",
      paragraph(
        "I wrote a ",
        link("Python script to check each rail", "https://github.com/cbetz/pixel-media/blob/main/src/pixelmedia/railrepaint.py"),
        " at one-pixel intervals. First I check the original render. Is there a dark rail with lighter pavement on both sides? I take a majority vote across nine samples and exclude buildings and tree canopies."
      ),
      "Then I check the pixel art. I leave even a faint existing rail alone. Where one is missing, I look for a patch of flat gray pavement. I skip runs shorter than 12 pixels. A couple of stray dots in a gap between a roof and a tree just look like dirt.",
      heading("Why the dots line up"),
      "The model had already shown me how to draw the missing track. On the eastern blocks, each rail was a faint line with dark dots two pixels wide, spaced four pixels apart. The strip of road between the rails was a little warmer and lighter.",
      "I measured the spacing from the start of the route. That keeps the dots on opposite rails side by side. It also means the pattern picks up in the right place after a tree or at the edge of the next image.",
      "I compared the map files before and after the repair. The script changed 3,180 pixels across three images. The other 25 were identical, byte for byte."
    ),
  },
];
