import type { ProjectImpactMetric } from '../data/portfolioData';

interface ImpactMetricsProps {
  metrics: ProjectImpactMetric[];
  accent?: string;
  variant?: 'full' | 'compact';
  kicker?: string;
  heading?: string;
  reducedMotion?: boolean;
  className?: string;
}

function getGridClass(count: number, variant: 'full' | 'compact'): string {
  if (variant === 'compact') {
    if (count >= 4) return 'grid-cols-2 sm:grid-cols-4';
    if (count === 3) return 'grid-cols-1 sm:grid-cols-3';
    return 'grid-cols-2';
  }
  if (count >= 5) return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5';
  if (count === 4) return 'grid-cols-2 lg:grid-cols-4';
  if (count === 3) return 'grid-cols-1 sm:grid-cols-3';
  return 'grid-cols-1 sm:grid-cols-2';
}

export function ImpactMetrics({
  metrics,
  accent = '#648BFF',
  variant = 'full',
  kicker,
  heading,
  className = '',
}: ImpactMetricsProps) {
  if (!metrics.length) return null;

  const gridClass = getGridClass(metrics.length, variant);

  if (variant === 'compact') {
    return (
      <div className={className}>
        {kicker && (
          <p className="mb-2.5 font-jetbrains text-[11px]" style={{ color: accent }}>
            {kicker}
          </p>
        )}
        <dl
          className={`grid gap-px border border-[#1B2230] bg-[#1B2230] ${gridClass}`}
        >
          {metrics.map((metric) => (
            <div
              key={`${metric.label}-${metric.value}`}
              className="flex flex-col justify-between bg-[#0B0E15] px-3.5 py-3"
            >
              <dt className="order-2 mt-1 font-jetbrains text-[10px] leading-snug text-[#B7C0D0]/85">
                {metric.label}
              </dt>
              <dd
                className="order-1 font-antonio text-2xl font-bold leading-none tracking-tight text-[#F0F2F5] sm:text-[1.75rem]"
                style={{ color: metric.verification === 'verified-quantitative' ? '#F0F2F5' : '#DCE4F2' }}
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className={className}>
      {(kicker || heading) && (
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          {kicker && (
            <p className="font-jetbrains text-xs" style={{ color: accent }}>
              {kicker}
            </p>
          )}
          {heading && (
            <h2 className="font-bodoni text-2xl italic text-[#DCE4F2] sm:text-3xl">
              {heading}
            </h2>
          )}
        </div>
      )}

      <ul
        aria-label={kicker ?? heading ?? 'Verified project impact metrics'}
        className={`grid gap-px border border-[#1B2230] bg-[#1B2230] ${gridClass}`}
      >
        {metrics.map((metric, idx) => (
          <li
            key={`${metric.label}-${metric.value}`}
            className="flex flex-col justify-between bg-[#0C1018] p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className="h-px w-6"
                  style={{ backgroundColor: accent }}
                />
                <span className="font-jetbrains text-[10px] text-[#8F9AB0]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-4 font-antonio text-4xl font-bold leading-none tracking-tight text-[#F0F2F5] sm:text-5xl">
                {metric.value}
              </p>
              <p
                className="mt-2.5 font-jetbrains text-xs"
                style={{ color: accent }}
              >
                {metric.label}
              </p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#B7C0D0]">
              {metric.context}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
