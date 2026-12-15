import { CheckCircle2, Clock3, LoaderCircle, XCircle, type LucideIcon } from 'lucide-react';
import type { NotesStatus } from '@/lib/api/types';
import { cn } from '@/lib/utils';

const STATUS_META: Record<NotesStatus, { label: string; icon: LucideIcon; className: string }> = {
  IN_QUEUE: { label: 'Queued', icon: Clock3, className: 'text-muted' },
  PROCESSING: { label: 'Processing', icon: LoaderCircle, className: 'text-ink' },
  COMPLETED: { label: 'Ready', icon: CheckCircle2, className: 'text-primary' },
  FAILED: { label: 'Failed', icon: XCircle, className: 'text-ink' },
};

/** Status is icon plus text on a mist tint, never colour alone (SKILL.md section 3). */
export function StatusBadge({ status }: { status: NotesStatus }) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-md bg-mist px-2.5 py-1 text-small font-semibold',
        meta.className,
      )}
    >
      <Icon
        className={cn('size-4', status === 'PROCESSING' && 'motion-safe:animate-spin')}
        aria-hidden="true"
      />
      {meta.label}
    </span>
  );
}
