import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";
import markdownStyles from "./markdown-styles.module.css";
import type { Post } from "@/lib/types";

export default function PostBody({ content }: { content: Post["content"] }) {
  return (
    <div className={markdownStyles["markdown"]}>
      {documentToReactComponents(content.json, {
        renderNode: {
          [BLOCKS.PARAGRAPH]: (node, children) =>
            node.data.codeBlock ? <pre>{children}</pre> : <p>{children}</p>,
        },
      })}
    </div>
  );
}
