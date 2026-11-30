import { AVAILABILITY_CONFIG, type AvailabilityStatus } from '../data/editorialMeta';

export type AvailabilityBadgeVariant = 'inline' | 'banner' | 'footer';

interface AvailabilityBadgeProps {
  variant?: AvailabilityBadgeVariant;
  className?: string;
}

const STATUS_VISUAL: Record<
  AvailabilityStatus,
  { accent: string; statusWord: string }
> = {
  open: { accent: '#3DDC97', statusWord: 'Open' },
  limited: { accent: '#648BFF', statusWord: 'Limited' },
  unavailable: { accent: '#8F9AB0', statusWord: 'Unavailable' },
};

export function AvailabilityBadge({
  variant = 'inline',
  className = '',
}: AvailabilityBadgeProps) {
  const { status, shortLabel, badgeLabel, summary, contactNote, accessibleDescription } =
    AVAILABILITY_CONFIG;
  const visual = STATUS_VISUAL[status];

  if (variant === 'footer') {
    return (
      <div
        role="status"
        aria-label={accessibleDescription}
        data-availability-status={status}
        className={`inline-flex items-center gap-2.5 border border-[#1B2230] bg-[#0B0E15] px-3 py-1.5 font-jetbrains text-[11px] text-[#DCE4F2] ${className}`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rotate-45"
          style={{ backgroundColor: visual.accent }}
        />
        <span style={{ color: visual.accent }}>Status:</span>
        <span>{shortLabel}</span>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <aside
        role="status"
        aria-label={accessibleDescription}
        data-availability-status={status}
        className={`border border-[#1B2230] border-l-2 bg-[#0C1018] px-5 py-4 ${className}`}
        style={{ borderLeftColor: visual.accent }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2.5 font-jetbrains text-xs text-[#F0F2F5]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rotate-45"
              style={{ backgroundColor: visual.accent }}
            />
            <span style={{ color: visual.accent }}>Availability</span>
            <span aria-hidden="true" className="text-[#B7C0D0]/45">
              /
            </span>
            <span className="font-medium" style={{ color: visual.accent }}>
              {visual.statusWord}
            </span>
            <span aria-hidden="true" className="text-[#B7C0D0]/45">
              ·
            </span>
            <span>{badgeLabel}</span>
          </div>
          <span className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
            {AVAILABILITY_CONFIG.location}
          </span>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#B7C0D0]">{contactNote}</p>
        <p className="sr-only">{summary}</p>
      </aside>
    );
  }

  return (
    <div
      role="status"
      aria-label={accessibleDescription}
      data-availability-status={status}
      className={`inline-flex items-center gap-2.5 border border-[#1B2230] bg-[#0C1018]/90 px-3.5 py-1.5 font-jetbrains text-[11px] text-[#DCE4F2] ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rotate-45"
        style={{ backgroundColor: visual.accent }}
      />
      <span style={{ color: visual.accent }}>{visual.statusWord}</span>
      <span aria-hidden="true" className="text-[#B7C0D0]/40">
        ·
      </span>
      <span>{shortLabel}</span>
    </div>
  );
}
