import { Children, cloneElement, isValidElement } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Streamdown } from "streamdown";
import { InlineRuleText } from "./InlineRuleText";

type InlineProps = { children?: ReactNode; node?: { tagName?: string } };
const formattingTags = new Set(["strong", "em", "b", "i", "del", "s", "span"]);

// Only descend through inline formatting. Links, code, images and nested block
// elements are untouched. Nested blocks are handled by their own renderers.
export function annotateInlineChildren(children: ReactNode): ReactNode {
  return Children.map(children, child => {
    if (typeof child === "string") return <InlineRuleText text={child} />;
    if (!isValidElement<InlineProps>(child)) return child;
    const tag = typeof child.type === "string" ? child.type : child.props.node?.tagName;
    if (tag && formattingTags.has(tag)) {
      return cloneElement(child, { children: annotateInlineChildren(child.props.children) });
    }
    return child;
  });
}

type MarkdownProps = ComponentProps<typeof Streamdown>;
// Keep the original Markdown structure; use the application's theme and the
// same data-streamdown attributes for styling. Never rewrite raw Markdown.
const ruleComponents: NonNullable<MarkdownProps["components"]> = {
  p: ({ children, node: _node, className, ...props }) => <p {...props} data-streamdown="paragraph" className={`leading-relaxed ${className ?? ""}`}>{annotateInlineChildren(children)}</p>,
  li: ({ children, node: _node, className, ...props }) => <li {...props} data-streamdown="list-item" className={`my-1 ${className ?? ""}`}>{annotateInlineChildren(children)}</li>,
  th: ({ children, node: _node, className, ...props }) => <th {...props} data-streamdown="table-header" className={`p-2 text-left font-semibold ${className ?? ""}`}>{annotateInlineChildren(children)}</th>,
  td: ({ children, node: _node, className, ...props }) => <td {...props} data-streamdown="table-cell" className={`p-2 ${className ?? ""}`}>{annotateInlineChildren(children)}</td>,
  h1: ({ children, node: _node, className, ...props }) => <h1 {...props} data-streamdown="heading-1" className={`mt-6 mb-3 font-semibold text-3xl ${className ?? ""}`}>{annotateInlineChildren(children)}</h1>,
  h2: ({ children, node: _node, className, ...props }) => <h2 {...props} data-streamdown="heading-2" className={`mt-6 mb-2 font-semibold text-2xl ${className ?? ""}`}>{annotateInlineChildren(children)}</h2>,
  h3: ({ children, node: _node, className, ...props }) => <h3 {...props} data-streamdown="heading-3" className={`mt-5 mb-2 font-semibold text-lg ${className ?? ""}`}>{annotateInlineChildren(children)}</h3>,
  h4: ({ children, node: _node, className, ...props }) => <h4 {...props} data-streamdown="heading-4" className={`mt-4 mb-2 font-semibold ${className ?? ""}`}>{annotateInlineChildren(children)}</h4>,
  h5: ({ children, node: _node, className, ...props }) => <h5 {...props} data-streamdown="heading-5" className={`mt-3 mb-1 font-semibold ${className ?? ""}`}>{annotateInlineChildren(children)}</h5>,
  h6: ({ children, node: _node, className, ...props }) => <h6 {...props} data-streamdown="heading-6" className={`mt-3 mb-1 font-semibold ${className ?? ""}`}>{annotateInlineChildren(children)}</h6>,
};

export function RuleMarkdown({ components, ...props }: MarkdownProps) {
  return <Streamdown {...props} components={{ ...ruleComponents, ...components }} />;
}
