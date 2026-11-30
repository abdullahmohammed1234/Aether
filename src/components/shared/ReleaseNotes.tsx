import { ArrowUpRight } from 'lucide-react';
import { RELEASE_NOTES, type ReleaseNoteEntry } from '../../data/editorialMeta';
import type { PortfolioRoute } from '../../data/portfolioData';

interface ReleaseNotesProps {
  onNavigate: (route: PortfolioRoute) => void;
  compact?: boolean;
}

function scopeTone(scope: ReleaseNoteEntry['scope']): string {
  switch (scope) {
    case 'Portfolio':
      return '#648BFF';
    case 'Platform':
      return '#75D8E9';
    case 'Academic':
      return '#DCE4F2';
    case 'Security':
      return '#9575E8';
    default:
      return '#B7C0D0';
  }
}

export function ReleaseNotes({ onNavigate, compact = false }: ReleaseNotesProps) {
  const notes = compact ? RELEASE_NOTES.slice(0, 4) : RELEASE_NOTES;

  return (
    <section className="border border-[#1B2230] bg-[#11151D] p-6 sm:p-7" aria-labelledby="release-notes-heading">
      <div className="border-b border-[#1B2230] pb-4">
        <p className="font-jetbrains text-xs text-[#648BFF]">Release Narrative</p>
        <h2 id="release-notes-heading" className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">
          AETHER Release Notes
        </h2>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#B7C0D0]">
          Documented portfolio and project milestones drawn from verified implementation history.
          Approximate months are labeled when exact day-level dates are not established.
        </p>
      </div>

      {notes.length === 0 ? (
        <p className="mt-5 text-xs text-[#B7C0D0]">No release notes have been published yet.</p>
      ) : (
        <ol className="mt-5 space-y-4">
          {notes.map((note) => (
            <li key={note.id} className="border border-[#1B2230] bg-[#0C1018] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-jetbrains text-[11px] text-[#75D8E9]">{note.version}</span>
                  <span
                    className="font-jetbrains text-[10px] tracking-[0.08em] uppercase"
                    style={{ color: scopeTone(note.scope) }}
                  >
                    {note.scope}
                  </span>
                </div>
                <span className="font-jetbrains text-[11px] text-[#B7C0D0]">{note.date}</span>
              </div>
              <h3 className="mt-2 font-manrope text-sm font-semibold text-[#F0F2F5]">{note.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B7C0D0]">{note.summary}</p>
              {!compact && (
                <ul className="mt-3 space-y-1.5 text-xs text-[#DCE4F2]/90">
                  {note.changes.map((change) => (
                    <li key={change} className="flex gap-2">
                      <span className="text-[#648BFF]">—</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              )}
              {note.linkedRoute && (
                <button
                  type="button"
                  onClick={() => onNavigate(note.linkedRoute!)}
                  className="mt-3 inline-flex items-center gap-1.5 font-jetbrains text-[11px] text-[#75D8E9] underline-offset-4 hover:underline"
                >
                  Open related route
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
