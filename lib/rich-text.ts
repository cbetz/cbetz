// Local case studies use the same document format as the CMS. Both HTML and
// the Markdown alternate can then render the links and headings unchanged.
import {
  BLOCKS,
  INLINES,
  MARKS,
  type Document,
  type Inline,
  type Text,
  type TopLevelBlock,
} from "@contentful/rich-text-types";

function text(value: string): Text {
  return { nodeType: "text", value, marks: [], data: {} };
}

export function link(label: string, uri: string): Inline {
  return { nodeType: INLINES.HYPERLINK, data: { uri }, content: [text(label)] };
}

export function code(value: string): Text {
  return { ...text(value), marks: [{ type: MARKS.CODE }] };
}

export function paragraph(...parts: (string | Inline | Text)[]): TopLevelBlock {
  return {
    nodeType: BLOCKS.PARAGRAPH,
    data: {},
    content: parts.map((part) => typeof part === "string" ? text(part) : part),
  };
}

export function codeBlock(value: string): TopLevelBlock {
  return { ...paragraph(code(value)), data: { codeBlock: true } };
}

export function heading(title: string): TopLevelBlock {
  return { nodeType: BLOCKS.HEADING_2, data: {}, content: [text(title)] };
}

export function richText(...blocks: (string | TopLevelBlock)[]): { json: Document } {
  return {
    json: {
      nodeType: BLOCKS.DOCUMENT,
      data: {},
      content: blocks.map((block) => typeof block === "string" ? paragraph(block) : block),
    },
  };
}
