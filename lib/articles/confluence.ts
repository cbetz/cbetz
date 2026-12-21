import { code, codeBlock, heading, link, paragraph, richText } from "../rich-text";

export const article = {
  slug: "edit-confluence-pages-in-markdown",
  title: "How to edit Confluence pages in Markdown and catch conflicts",
  excerpt:
    "A local diff can look perfect even after someone else has changed the page. Here’s how I catch that conflict with Confluence Agent CLI and keep both edits.",
  content: richText(
    "A release checklist says “Run the smoke test.” I want to add two words, “in staging.” While I’m editing, a teammate adds a step to record the release ID. My change still looks right in a diff. Would publishing it erase theirs?",
    paragraph(
      "I ran this example with ",
      link("Confluence Agent CLI", "https://github.com/cbetz/confluence-agent-cli"),
      " against a local mock of Confluence Cloud. The checklist is fictional. The CLI caught the conflict before publishing. Here’s how."
    ),
    heading("Pull just the checklist"),
    paragraph(
      "After ",
      link("configuring the CLI", "https://github.com/cbetz/confluence-agent-cli#readme"),
      ", use your page ID in place of ",
      code("123456"),
      ". A depth of zero keeps child pages out of this edit."
    ),
    codeBlock("conf pull 123456 --out wiki --depth 0"),
    paragraph(
      "I opened ",
      code("wiki/release-checklist-123456/page.md"),
      ", added the two words and saved. The CLI keeps a snapshot of the original, so I can review the edit even if the folder isn’t in Git."
    ),
    codeBlock("conf diff --dir wiki"),
    "The diff shows the line before and after my edit.",
    codeBlock("-Run the smoke test.\n+Run the smoke test in staging."),
    paragraph(
      "Confluence macros can get lost in a Markdown conversion. When the CLI detects that risk, it blocks the Markdown push by default. For those pages, I edit ",
      code("page.storage.html"),
      " instead."
    ),
    heading("Check what changed in Confluence"),
    codeBlock("conf push --dir wiki --dry-run"),
    "I pulled version 7. On the first dry run, the CLI read the remote version and printed its plan.",
    codeBlock("Would push 123456 Release checklist from markdown -> v8"),
    paragraph(
      "Then I changed the mock to serve version 8 with my teammate’s new step. I ran both commands again. ",
      code("conf diff"),
      " showed the same two lines and made zero network requests. The dry run made one GET request and stopped with a version conflict. My local copy was still based on version 7."
    ),
    heading("Keep both edits"),
    "I pulled the latest page into a second folder so I could keep my original edit open alongside it.",
    codeBlock("conf pull 123456 --out fresh --depth 0"),
    paragraph(
      "I added “in staging” to the first line of the new ",
      code("page.md"),
      " and left “Record the release ID” alone. Then I checked the new folder."
    ),
    codeBlock("conf diff --dir fresh\nconf push --dir fresh --dry-run"),
    "This time the diff showed the new step as unchanged context, and the dry run proposed version 9. I stopped there. The mock received only GET requests.",
    paragraph(
      "A dry run doesn’t reserve a version. When you publish, ",
      link("the CLI repeats the version check", "https://github.com/cbetz/confluence-agent-cli/blob/da4d84957b152845d59652f363c4fb8af8053399/src/push.ts#L34-L89"),
      " by default. That matters most when a review takes longer than the edit."
    )
  ),
};
