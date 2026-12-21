import { code, codeBlock, heading, link, paragraph, richText } from "../rich-text";

export const article = {
  slug: "verify-fhir-writes-after-rejection",
  title: "How I tested AI chart approvals with five FHIR reads",
  excerpt:
    "I gave Last EHR the same request twice, approved it once and declined it once. Five independent FHIR reads showed exactly when a new observation appeared.",
  content: richText(
    "The most interesting moment in my Last EHR demo is the few seconds I spend doing nothing. There’s a proposed heart rate of 72 beats per minute on the screen. The app is waiting for me to approve it. Has it already saved the observation?",
    "If I only checked the chart before starting and after clicking Approve, I could miss an early write. The app could save the moment it proposed the change, then do nothing when I clicked. I’d still see one new observation at the end.",
    paragraph(
      "So I added a read while the decision was still mine to make. In the ",
      link("90-second walkthrough", "https://www.lastehr.com/demo/approve-and-decline.mp4"),
      ", the assistant follows a fixed script. The patient is fictional. The browser sends the approved change to a real, local HAPI FHIR server. The script makes no external model calls."
    ),
    heading("Five reads, two decisions"),
    paragraph(
      "I ran a ",
      link("separate read-only script", "https://github.com/cbetz/last-ehr/blob/main/tools/demo-video/proof.mjs"),
      " against the server. It looks up the synthetic patient by a stable identifier. In the November 6 recording, that lookup returned patient 1059. Here’s the search the script ran at each checkpoint."
    ),
    codeBlock("GET /fhir/Observation?patient=1059&_count=1&_total=accurate"),
    paragraph(
      "I asked for one result per page. That makes it easy to catch a test that forgets to follow the ",
      code("next"),
      " link. The script collects every page, checks each observation’s patient and compares the number of unique IDs with the total the server reported."
    ),
    "The first read returned seven IDs. While the proposal waited, I got the same seven. After I approved it, I got eight. I checked the new record, Observation/1076, against the preview. It belonged to the right patient and contained 72 bpm, the LOINC heart rate code 8867-4 and the AIAST label for AI assistance.",
    "I submitted the same request again. Eight IDs while it waited. I clicked Cancel & revise. Still eight.",
    heading("Which eight?"),
    paragraph(
      "A count can hide a swap. Delete one observation and create another, and the total stays put. Here’s the comparison you can make with the sorted ID lists in the ",
      link("published snapshot report", "https://www.lastehr.com/demo/approve-and-decline.proof.json"),
      "."
    ),
    codeBlock("assert.deepEqual(canceled.observationIds, approved.observationIds)"),
    "The first approval gave me a new baseline. Comparing the final read with the original seven would have counted the observation I’d explicitly asked the app to save.",
    paragraph(
      "The ",
      link("capture notes", "https://github.com/cbetz/last-ehr/blob/main/docs/evidence/demo-approval-2026-11-06.md"),
      " describe the limits. Only one writer was active. A write rolled back between reads could slip through, as could an edit to another observation that kept its ID. And a scripted assistant tells me nothing about the quality of a model’s suggestions."
    ),
    "In this test, one approved observation appeared in the patient’s chart. When I declined the second proposal, the next read found the same eight observations by ID, with the approved value still in place."
  ),
};
