import type { ReactNode } from 'react';

/** Renders **bold** segments as strong text; everything else is plain text nodes. */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b${index}`} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function normalizeForCompare(value: string): string {
  return value.trim().replace(/\.*$/, '').toLowerCase();
}

/**
 * Renders generated-notes plain text as structured rich text: markdown or
 * lead-in headings, bullet and numbered lists, and paragraphs. The stored
 * text is the source of truth (copy/paste uses it verbatim); this is a
 * presentation-only interpretation of its lines. A first line identical to
 * the note title is skipped because the panel header already shows it.
 */
export function StructuredNotesText({ text, title }: { text: string; title?: string | null }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let listKind: 'ul' | 'ol' | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    const joined = paragraph.join(' ');
    paragraph = [];
    blocks.push(
      <p key={blocks.length} className="max-w-prose text-body text-ink">
        {renderInline(joined, `p${blocks.length}`)}
      </p>,
    );
  };

  const flushList = () => {
    if (listKind === null || listItems.length === 0) {
      listKind = null;
      listItems = [];
      return;
    }
    const items = listItems;
    const kind = listKind;
    listKind = null;
    listItems = [];
    const listClassName =
      kind === 'ul'
        ? 'list-disc space-y-1.5 pl-5 text-body text-ink marker:text-primary'
        : 'list-decimal space-y-1.5 pl-5 text-body text-ink marker:text-primary';
    blocks.push(
      kind === 'ul' ? (
        <ul key={blocks.length} className={listClassName}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `li${blocks.length}-${itemIndex}`)}</li>
          ))}
        </ul>
      ) : (
        <ol key={blocks.length} className={listClassName}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `li${blocks.length}-${itemIndex}`)}</li>
          ))}
        </ol>
      ),
    );
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
  };

  const pushHeading = (headingText: string) => {
    flushAll();
    blocks.push(
      <h3 key={blocks.length} className="max-w-prose font-display text-h3 font-semibold text-ink">
        {renderInline(headingText, `h${blocks.length}`)}
      </h3>,
    );
  };

  const nextNonBlankIsList = (fromIndex: number): boolean => {
    for (let i = fromIndex; i < lines.length; i++) {
      const candidate = lines[i].trim();
      if (!candidate) continue;
      return /^([-*•])\s+/.test(candidate) || /^\d+[.)]\s+/.test(candidate);
    }
    return false;
  };

  let skippedTitle = false;
  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushAll();
      return;
    }

    if (!skippedTitle && title && normalizeForCompare(line) === normalizeForCompare(title)) {
      skippedTitle = true;
      return;
    }

    const markdownHeading = line.match(/^#{1,3}\s+(.*)$/);
    if (markdownHeading) {
      pushHeading(markdownHeading[1]);
      return;
    }

    const bullet = line.match(/^([-*•])\s+(.*)$/);
    if (bullet) {
      flushParagraph();
      if (listKind !== 'ul') {
        flushList();
        listKind = 'ul';
      }
      listItems.push(bullet[2]);
      return;
    }

    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (numbered) {
      flushParagraph();
      if (listKind !== 'ol') {
        flushList();
        listKind = 'ol';
      }
      listItems.push(numbered[1]);
      return;
    }

    // Lead-in subheading: a short line (optionally colon-terminated) that
    // introduces a following list, e.g. "Foods that Bring Out Odor".
    const looksLikeHeading =
      line.length <= 80 && !line.endsWith('.') && nextNonBlankIsList(index + 1);
    if (looksLikeHeading) {
      pushHeading(line);
      return;
    }

    flushList();
    paragraph.push(line);
  });
  flushAll();

  if (blocks.length === 0) return null;
  return <div className="mt-4 max-w-prose space-y-4">{blocks}</div>;
}
