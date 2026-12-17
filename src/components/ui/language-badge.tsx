import { formatLanguage } from '@/lib/format';

/**
 * Detected-language label styled like the status badges (SKILL.md
 * section 6): mist fill, small semibold primary text, 6px radius.
 */
export function LanguageBadge({ code }: { code: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-md bg-mist px-2.5 py-1 text-small font-semibold text-primary">
      {formatLanguage(code)}
    </span>
  );
}
