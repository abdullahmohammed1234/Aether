import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import type { PortfolioRoute } from '../../data/portfolioData';
import {
  buildCommandIndex,
  COMMAND_CATEGORY_ORDER,
  searchCommands,
  type CommandCategory,
  type CommandItem,
} from '../../data/commandIndex';
import { PORTFOLIO_EDITORIAL_META } from '../../data/editorialMeta';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

function groupByCategory(items: CommandItem[]): { category: CommandCategory; items: CommandItem[] }[] {
  return COMMAND_CATEGORY_ORDER.map((category) => ({
    category,
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

export function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
  reducedMotion = false,
}: CommandPaletteProps) {
  const dialogTitleId = useId();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const catalog = useMemo(() => buildCommandIndex(), []);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchCommands(query, catalog), [query, catalog]);
  const grouped = useMemo(() => groupByCategory(results), [results]);
  const flatResults = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-cmd-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  useEffect(() => {
    if (open) return;
    previouslyFocused.current?.focus?.();
  }, [open]);

  const runCommand = (item: CommandItem) => {
    onOpenChange(false);

    if (item.action === 'open-coop-pdf') {
      const href = item.href ?? PORTFOLIO_EDITORIAL_META.coopResumeAsset.href;
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.download = PORTFOLIO_EDITORIAL_META.coopResumeAsset.downloadFilename;
      anchor.rel = 'noopener';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      return;
    }

    if (item.action === 'mailto' && item.href) {
      window.location.href = item.href;
      return;
    }

    if (item.href && !item.route) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (item.route) {
      onNavigate(item.route);
      if (item.action === 'scroll-coop-resume') {
        window.setTimeout(() => {
          document.getElementById('coop-resume-document')?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 80);
      }
    }
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, Math.max(flatResults.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const selected = flatResults[activeIndex];
      if (selected) runCommand(selected);
    } else if (event.key === 'Tab') {
      // Keep focus inside dialog: cycle between input and active option semantics via listbox.
      event.preventDefault();
      if (event.shiftKey) {
        setActiveIndex((prev) => (prev <= 0 ? Math.max(flatResults.length - 1, 0) : prev - 1));
      } else {
        setActiveIndex((prev) => (prev >= flatResults.length - 1 ? 0 : prev + 1));
      }
    }
  };

  if (!open) return null;

  let runningIndex = -1;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] sm:px-6">
      <button
        type="button"
        aria-label="Close command palette"
        className="absolute inset-0 bg-[#080A0F]/72"
        onClick={() => onOpenChange(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={dialogTitleId}
        className={`relative z-[81] w-full max-w-2xl overflow-hidden border border-[#1B2230] bg-[#0C1018] ${reducedMotion ? '' : 'animate-[aether-palette-in_160ms_ease-out]'
          }`}
      >
        <div className="flex items-center gap-3 border-b border-[#1B2230] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#75D8E9]" aria-hidden="true" />
          <h2 id={dialogTitleId} className="sr-only">
            AETHER Command Palette
          </h2>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Search routes, projects, technologies, experience…"
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              flatResults[activeIndex] ? `cmd-option-${flatResults[activeIndex].id}` : undefined
            }
            className="w-full bg-transparent font-manrope text-sm text-[#F0F2F5] outline-none placeholder:text-[#B7C0D0]/55"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-jetbrains text-[11px] text-[#B7C0D0] hover:text-[#F0F2F5]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#1B2230] text-[#B7C0D0] hover:border-[#648BFF] hover:text-[#F0F2F5]"
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label="Command results"
          className="max-h-[min(58vh,420px)] overflow-y-auto"
        >
          {flatResults.length === 0 ? (
            <p className="px-5 py-8 font-jetbrains text-xs text-[#B7C0D0]" role="status">
              No matching commands for “{query}”.
            </p>
          ) : (
            grouped.map((group) => {
              const groupLabelId = `cmd-group-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <div
                  key={group.category}
                  role="group"
                  aria-labelledby={groupLabelId}
                  className="border-b border-[#1B2230] pb-2 last:border-b-0"
                >
                  <p
                    id={groupLabelId}
                    role="presentation"
                    className="px-4 pt-3 pb-1.5 font-jetbrains text-[10px] tracking-[0.12em] text-[#75D8E9]/85 uppercase"
                  >
                    {group.category}
                  </p>
                  {group.items.map((item) => {
                    runningIndex += 1;
                    const index = runningIndex;
                    const active = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        id={`cmd-option-${item.id}`}
                        role="option"
                        aria-selected={active}
                        data-cmd-index={index}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => runCommand(item)}
                        className={`flex w-full items-start justify-between gap-4 px-4 py-2.5 text-left transition-colors ${active ? 'bg-[#131926]' : 'hover:bg-[#11151D]'
                          }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-manrope text-sm text-[#F0F2F5]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block truncate font-jetbrains text-[11px] text-[#B7C0D0]">
                            {item.subtitle}
                          </span>
                        </span>
                        {active && (
                          <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-jetbrains text-[10px] text-[#75D8E9]">
                            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
                            Enter
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1B2230] px-4 py-2.5 font-jetbrains text-[10px] text-[#B7C0D0]/75">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span>{flatResults.length} results</span>
        </div>
      </div>
    </div>
  );
}

export function CommandPaletteTrigger({ onClick }: { onClick: () => void }) {
  const isMac =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-3 py-2 font-jetbrains text-[11px] text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
    >
      <Search className="h-3.5 w-3.5 text-[#75D8E9]" aria-hidden="true" />
      <span className="hidden lg:inline">Command</span>
      <span className="sr-only lg:hidden">Command</span>
      <span className="sr-only"> palette</span>
      <kbd
        aria-hidden="true"
        className="hidden rounded-none border border-[#1B2230] bg-[#080A0F] px-1.5 py-0.5 text-[10px] text-[#B7C0D0] lg:inline"
      >
        {isMac ? '⌘K' : 'Ctrl K'}
      </kbd>
    </button>
  );
}
