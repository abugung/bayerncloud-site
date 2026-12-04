import React from "react";
import { ExternalLink } from "lucide-react";
import { LinkKontakt } from "@/components/widgets/LinkKontakt";
import { LinkMail } from "@/components/widgets/LinkMail";
import { getLinkById } from "@/data/outbound-links";

/**
 * Resolves @link:linkId references to actual URLs
 * Converts [text](@link:linkId) -> [text](actualUrl)
 */
function resolveLinkReference(url: string): string {
  if (!url.startsWith("@link:")) {
    return url;
  }

  const linkId = url.replace("@link:", "");
  const link = getLinkById(linkId);

  if (!link) {
    console.warn(`[FAQ Link Resolver] Link reference not found: ${linkId}`);
    return "#missing-link";
  }

  return link.url;
}

/**
 * Parses markdown text with special support for:
 * - [text](url) - regular links
 * - [text](@link:linkId) - links from registry
 * - {mail} - renders as LinkMail component
 * - {kontakt:reason} - renders as LinkKontakt component
 * - Lines starting with "- " are treated as list items
 * - Lines starting with "(" are treated as metadata/images
 */

interface ParsedSegment {
  type: "text" | "link" | "mail" | "kontakt" | "image" | "list";
  content: React.ReactNode;
  metadata?: Record<string, string>;
}

/**
 * Parses a line of text and returns JSX elements
 * Handles markdown links [text](url), {mail}, and {kontakt:reason}
 */
export function parseMarkdownLine(line: string): React.ReactNode[] {
  const segments: React.ReactNode[] = [];
  let currentPos = 0;

  // RegExp for markdown links [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  // RegExp for {mail}
  const mailRegex = /\{mail\}/g;
  // RegExp for {kontakt:reason}
  const kontaktRegex = /\{kontakt:([^}]+)\}/g;

  let lastIndex = 0;
  const matchers: Array<{
    start: number;
    end: number;
    type: string;
    match: RegExpExecArray | string[];
  }> = [];

  // Find all markdown links
  let linkMatch;
  linkRegex.lastIndex = 0;
  while ((linkMatch = linkRegex.exec(line)) !== null) {
    matchers.push({
      start: linkMatch.index,
      end: linkMatch.index + linkMatch[0].length,
      type: "link",
      match: linkMatch,
    });
  }

  // Find all {mail} tokens
  let mailMatch;
  mailRegex.lastIndex = 0;
  while ((mailMatch = mailRegex.exec(line)) !== null) {
    matchers.push({
      start: mailMatch.index,
      end: mailMatch.index + mailMatch[0].length,
      type: "mail",
      match: mailMatch,
    });
  }

  // Find all {kontakt:reason} tokens
  let kontaktMatch;
  kontaktRegex.lastIndex = 0;
  while ((kontaktMatch = kontaktRegex.exec(line)) !== null) {
    matchers.push({
      start: kontaktMatch.index,
      end: kontaktMatch.index + kontaktMatch[0].length,
      type: "kontakt",
      match: kontaktMatch,
    });
  }

  // Sort matchers by position
  matchers.sort((a, b) => a.start - b.start);

  // Process matches in order
  let textPos = 0;
  for (const matcher of matchers) {
    // Add text before this match
    if (matcher.start > textPos) {
      segments.push(line.slice(textPos, matcher.start));
    }

    if (matcher.type === "link") {
      const linkMatch = matcher.match as RegExpExecArray;
      const [, text, rawUrl] = linkMatch;
      const url = resolveLinkReference(rawUrl);
      const isExternal = url.startsWith("http");
      const isMailto = url.startsWith("mailto:");

      if (isMailto) {
        const email = url.replace("mailto:", "");
        segments.push(<LinkMail key={`link-${matcher.start}`} text={text} />);
      } else if (isExternal) {
        segments.push(
          <a
            key={`link-${matcher.start}`}
            href={url}
            className="text-primary hover:underline inline-flex items-center gap-1 bg-primary/10 dark:bg-bayern-royalblau px-1 rounded-sm font-medium"
            target="_blank"
            rel="noopener noreferrer"
          >
            {text}
            <ExternalLink size={16} className="ml-1" />
          </a>,
        );
      } else {
        // Internal link
        segments.push(
          <a
            key={`link-${matcher.start}`}
            href={url}
            className="text-primary hover:underline bg-primary/10 dark:bg-bayern-royalblau px-1 rounded-sm font-medium"
          >
            {text}
          </a>,
        );
      }
    } else if (matcher.type === "mail") {
      segments.push(<LinkMail key={`mail-${matcher.start}`} />);
    } else if (matcher.type === "kontakt") {
      const kontaktMatch = matcher.match as RegExpExecArray;
      const reason = kontaktMatch[1];
      // Use default text or extract from context
      segments.push(<LinkKontakt key={`kontakt-${matcher.start}`} text="kontaktiert" />);
    }

    textPos = matcher.end;
  }

  // Add remaining text
  if (textPos < line.length) {
    segments.push(line.slice(textPos));
  }

  return segments.length > 0 ? segments : [line];
}

/**
 * Main parsing function that takes an array of text lines and returns JSX elements
 * Handles formatting, lists, images, and markdown syntax
 */
export function parseMarkdown(answerLines: string[]): React.ReactNode[] {
  return answerLines.map((text, idx) => {
    // Image/metadata lines - start with (
    if (text.startsWith("(") && text.endsWith(")")) {
      const content = text.slice(1, -1); // Remove parentheses

      // Check if it's an image file
      if (/\.(png|jpg|jpeg|gif|webp|svg)$/i.test(content)) {
        return <img key={idx} src={content} alt="FAQ illustration" className="mt-4 max-w-full h-auto rounded-sm" />;
      }

      // Otherwise render as metadata text
      return (
        <div key={idx} className="italic text-sm mt-2">
          {text}
        </div>
      );
    }

    // List items - start with "- "
    if (text.startsWith("- ")) {
      return (
        <div key={idx} className="ml-4">
          {parseMarkdownLine(text)}
        </div>
      );
    }

    // Regular paragraphs
    return (
      <p key={idx} className={idx > 0 ? "mt-2" : ""}>
        {parseMarkdownLine(text)}
      </p>
    );
  });
}

export default parseMarkdown;
