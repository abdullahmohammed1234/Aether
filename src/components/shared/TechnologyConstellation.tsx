import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioRoute, ProjectId } from '../../data/portfolioData';
import {
  buildConstellationEdges,
  CONSTELLATION_PROJECTS,
  EXPERIENCE_CONTEXT_META,
  EXPERIENCE_CONTEXTS,
  getProjectsForTechnology,
  getRelatedTechnologies,
  getTechnologiesForProject,
  TECH_CATEGORIES,
  TECH_CATEGORY_META,
  TECHNOLOGY_NODES,
  type ExperienceContext,
  type TechCategory,
  type TechnologyNode,
} from '../../data/technologyConstellation';

interface TechnologyConstellationProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

type SelectionMode =
  | { kind: 'tech'; id: string }
  | { kind: 'project'; id: ProjectId }
  | null;

export function TechnologyConstellation({
  onNavigate,
  reducedMotion = false,
}: TechnologyConstellationProps) {
  const headingId = useId();
  const [categoryFilter, setCategoryFilter] = useState<TechCategory | 'all'>('all');
  const [contextFilter, setContextFilter] = useState<ExperienceContext | 'all'>('all');
  const [selection, setSelection] = useState<SelectionMode>({
    kind: 'tech',
    id: 'laravel',
  });

  const visibleNodes = useMemo(() => {
    return TECHNOLOGY_NODES.filter((node) => {
      const categoryOk = categoryFilter === 'all' || node.category === categoryFilter;
      const contextOk =
        contextFilter === 'all' || node.contexts.includes(contextFilter);
      return categoryOk && contextOk;
    });
  }, [categoryFilter, contextFilter]);

  const edges = useMemo(() => buildConstellationEdges(visibleNodes), [visibleNodes]);

  const selectedTech: TechnologyNode | null =
    selection?.kind === 'tech'
      ? TECHNOLOGY_NODES.find((n) => n.id === selection.id) ?? null
      : null;

  const selectedProject =
    selection?.kind === 'project'
      ? CONSTELLATION_PROJECTS.find((p) => p.id === selection.id) ?? null
      : null;

  const techProjects = useMemo(
    () => (selectedTech ? getProjectsForTechnology(selectedTech) : []),
    [selectedTech]
  );

  const projectTechs = useMemo(
    () => (selectedProject ? getTechnologiesForProject(selectedProject.id) : []),
    [selectedProject]
  );

  const highlightedIds = useMemo(() => {
    const ids = new Set<string>();
    if (selectedTech) {
      ids.add(selectedTech.id);
      for (const edge of edges) {
        if (edge.from === selectedTech.id) ids.add(edge.to);
        if (edge.to === selectedTech.id) ids.add(edge.from);
      }
    }
    if (selectedProject) {
      for (const tech of projectTechs) ids.add(tech.id);
    }
    return ids;
  }, [selectedTech, selectedProject, edges, projectTechs]);

  useEffect(() => {
    if (categoryFilter === 'all' && contextFilter === 'all') return;
    if (selection?.kind === 'tech') {
      const stillVisible = visibleNodes.some((n) => n.id === selection.id);
      if (!stillVisible) {
        setSelection(visibleNodes[0] ? { kind: 'tech', id: visibleNodes[0].id } : null);
      }
    }
  }, [categoryFilter, contextFilter, selection, visibleNodes]);

  const relatedTechs = useMemo(
    () => (selectedTech ? getRelatedTechnologies(selectedTech) : []),
    [selectedTech]
  );

  const clearSelection = useCallback(() => setSelection(null), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clearSelection();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearSelection]);

  const selectTech = (id: string) => setSelection({ kind: 'tech', id });
  const selectProject = (id: ProjectId) => setSelection({ kind: 'project', id });

  const onNodeKeyDown = (event: ReactKeyboardEvent, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectTech(id);
    }
  };

  const scrollToMatrix = () => {
    document.getElementById('engineering-matrix')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      className="overflow-x-hidden border border-[#1B2230] bg-[#0C1018]"
      aria-labelledby={headingId}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1B2230] px-5 py-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-jetbrains text-xs text-[#648BFF]">Interactive Engineering Ecosystem</p>
          <h2
            id={headingId}
            className="mt-2 font-antonio text-3xl font-bold tracking-tight text-[#F0F2F5] sm:text-4xl"
          >
            TECHNOLOGY{' '}
            <span className="font-bodoni font-normal italic text-[#DCE4F2]">constellation</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B7C0D0]">
            Verified languages, frameworks, databases, and tools spanning project, academic,
            hackathon, and development-environment experience — select a node to inspect context
            and relationships.
          </p>
        </div>
        <p className="font-jetbrains text-[11px] text-[#8F9AB0]">
          {TECHNOLOGY_NODES.length} technologies · {CONSTELLATION_PROJECTS.length} projects
        </p>
      </div>

      <div className="space-y-3 border-b border-[#1B2230] px-5 py-4 sm:px-6">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Technology category filters"
        >
          <FilterChip
            label="All Categories"
            pressed={categoryFilter === 'all'}
            onClick={() => setCategoryFilter('all')}
          />
          {TECH_CATEGORIES.map((category) => (
            <FilterChip
              key={category}
              label={TECH_CATEGORY_META[category].label}
              pressed={categoryFilter === category}
              onClick={() => setCategoryFilter(category)}
              accent={TECH_CATEGORY_META[category].accent}
            />
          ))}
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Experience context filters"
        >
          <FilterChip
            label="All Experience"
            pressed={contextFilter === 'all'}
            onClick={() => setContextFilter('all')}
          />
          {EXPERIENCE_CONTEXTS.map((context) => (
            <FilterChip
              key={context}
              label={EXPERIENCE_CONTEXT_META[context].short}
              pressed={contextFilter === context}
              onClick={() => setContextFilter(context)}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        <div className="border-b border-[#1B2230] p-4 sm:p-5 lg:col-span-7 lg:border-r lg:border-b-0">
          <svg
            viewBox="0 0 100 100"
            className="hidden aspect-[16/12] w-full bg-[#080A0F] md:block"
            role="group"
            aria-label="Technology constellation graph"
          >
            <defs>
              <radialGradient id="constellation-glow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="rgba(100,139,255,0.12)" />
                <stop offset="100%" stopColor="rgba(8,10,15,0)" />
              </radialGradient>
            </defs>
            <rect width="100" height="100" fill="url(#constellation-glow)" />

            {edges.map((edge) => {
              const a = visibleNodes.find((n) => n.id === edge.from);
              const b = visibleNodes.find((n) => n.id === edge.to);
              if (!a || !b) return null;
              const active =
                highlightedIds.has(a.id) && highlightedIds.has(b.id) && highlightedIds.size > 0;
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={
                    active
                      ? edge.reason === 'project'
                        ? 'rgba(117,216,233,0.55)'
                        : 'rgba(100,139,255,0.5)'
                      : 'rgba(183,192,208,0.12)'
                  }
                  strokeWidth={active ? 0.45 : 0.22}
                  className={reducedMotion ? undefined : 'transition-[stroke,stroke-width] duration-200'}
                />
              );
            })}

            {visibleNodes.map((node) => {
              const active = selection?.kind === 'tech' && selection.id === node.id;
              const dimmed = highlightedIds.size > 0 && !highlightedIds.has(node.id);
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={active ? 3.1 : 2.2}
                    fill={active || highlightedIds.has(node.id) ? node.accent : '#11151D'}
                    stroke={node.accent}
                    strokeWidth={active ? 0.55 : 0.35}
                    opacity={dimmed ? 0.28 : 1}
                    tabIndex={0}
                    role="button"
                    aria-label={`${node.name}, ${TECH_CATEGORY_META[node.category].label}`}
                    aria-pressed={active}
                    className="cursor-pointer outline-none focus:stroke-[#F0F2F5]"
                    onClick={() => selectTech(node.id)}
                    onKeyDown={(event) => onNodeKeyDown(event, node.id)}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5.2}
                    textAnchor="middle"
                    fill={dimmed ? '#4A5568' : '#B7C0D0'}
                    style={{ fontSize: 2.15, fontFamily: 'JetBrains Mono, monospace' }}
                    className="pointer-events-none select-none"
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Accessible list — primary on mobile, secondary on desktop */}
          <ul
            className="grid gap-2 sm:grid-cols-2 md:mt-4"
            aria-label="Technology nodes"
          >
            {visibleNodes.map((node) => {
              const active = selection?.kind === 'tech' && selection.id === node.id;
              const related = highlightedIds.has(node.id);
              return (
                <li key={`list-${node.id}`}>
                  <button
                    type="button"
                    onClick={() => selectTech(node.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-2 border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#648BFF] bg-[#131926]'
                        : related
                          ? 'border-[#1B2230] bg-[#0F1420]'
                          : 'border-[#1B2230] bg-[#080A0F] hover:border-[#B7C0D0]/40'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rotate-45"
                        style={{ backgroundColor: node.accent }}
                      />
                      <span className="text-sm text-[#F0F2F5]">{node.name}</span>
                    </span>
                    <span className="font-jetbrains text-[10px] text-[#8F9AB0]">
                      {node.contexts.includes('academic') && !node.projectIds.length
                        ? 'ACADEMIC'
                        : TECH_CATEGORY_META[node.category].label.split(' ')[0]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="p-5 sm:p-6 lg:col-span-5" aria-live="polite">
          {selectedTech ? (
            <DetailPanel
              eyebrow={TECH_CATEGORY_META[selectedTech.category].label}
              accent={selectedTech.accent}
              title={selectedTech.name}
              body={selectedTech.description}
              onClear={clearSelection}
            >
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${selectedTech.name} experience contexts`}
              >
                {selectedTech.contexts.map((context) => (
                  <li
                    key={context}
                    className="border border-[#1B2230] bg-[#080A0F] px-2 py-1 font-jetbrains text-[10px] tracking-[0.06em] text-[#DCE4F2]"
                  >
                    {EXPERIENCE_CONTEXT_META[context].short}
                  </li>
                ))}
              </ul>

              {selectedTech.academicEvidence && selectedTech.academicEvidence.length > 0 && (
                <div className="mt-5">
                  <p className="font-jetbrains text-[11px] tracking-[0.08em] text-[#8F9AB0]">
                    Academic evidence
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selectedTech.academicEvidence.map((item) => (
                      <li
                        key={`${item.course}-${item.detail}`}
                        className="border border-dashed border-[#B7C0D0]/30 bg-[#080A0F] p-3.5"
                      >
                        <p className="font-jetbrains text-[11px] text-[#75D8E9]">{item.course}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#B7C0D0]">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedTechs.length > 0 && (
                <div className="mt-5">
                  <p className="font-jetbrains text-[11px] tracking-[0.08em] text-[#8F9AB0]">
                    Related technologies
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {relatedTechs.map((tech) => (
                      <li key={tech.id}>
                        <button
                          type="button"
                          onClick={() => selectTech(tech.id)}
                          className="border border-[#1B2230] bg-[#080A0F] px-2.5 py-1.5 font-jetbrains text-[10px] text-[#DCE4F2] hover:border-[#648BFF]"
                        >
                          {tech.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-5 font-jetbrains text-[11px] tracking-[0.08em] text-[#8F9AB0]">
                Project relationships
              </p>
              {techProjects.length > 0 ? (
                <ul className="mt-3 space-y-3">
                  {techProjects.map((project) => (
                    <li key={project.projectId} className="border border-[#1B2230] bg-[#080A0F] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => selectProject(project.projectId)}
                          className="text-left text-sm font-medium text-[#F0F2F5] hover:text-[#75D8E9]"
                        >
                          {project.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(project.route)}
                          className="inline-flex items-center gap-1 font-jetbrains text-[11px] text-[#75D8E9] underline-offset-4 hover:underline"
                        >
                          Case study
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">{project.context}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-[#B7C0D0]">
                  {selectedTech.academicEvidence?.length
                    ? 'Documented through academic coursework rather than a featured case-study stack card.'
                    : 'Documented in the verified skills matrix; not listed as a primary stack item on a published case study.'}
                </p>
              )}
            </DetailPanel>
          ) : selectedProject ? (
            <DetailPanel
              eyebrow="Project Exploration"
              accent={selectedProject.accent}
              title={selectedProject.title}
              body="Technologies below are linked from verified case-study metadata and constellation relationships."
              onClear={clearSelection}
            >
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${selectedProject.title} technologies`}>
                {projectTechs.map((tech) => (
                  <li key={tech.id}>
                    <button
                      type="button"
                      onClick={() => selectTech(tech.id)}
                      className="border border-[#1B2230] bg-[#080A0F] px-2.5 py-1.5 font-jetbrains text-[10px] text-[#DCE4F2] hover:border-[#648BFF]"
                    >
                      {tech.name}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate(selectedProject.route)}
                className="mt-5 inline-flex items-center gap-2 bg-[#F0F2F5] px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#080A0F] transition-colors hover:bg-[#C2453C] hover:text-[#F0F2F5]"
              >
                Open Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </DetailPanel>
          ) : (
            <div>
              <p className="font-jetbrains text-xs text-[#8F9AB0]">No selection</p>
              <h3 className="mt-2 font-antonio text-2xl font-bold text-[#F0F2F5]">
                Select a technology
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">
                Choose a constellation node or list item to inspect category, implementation
                context, and verified project links. Press Escape to clear.
              </p>
            </div>
          )}

          <div className="mt-6 border-t border-[#1B2230] pt-5">
            <p className="font-jetbrains text-[11px] tracking-[0.08em] text-[#8F9AB0]">
              Explore by project
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CONSTELLATION_PROJECTS.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => selectProject(project.id)}
                    aria-pressed={selection?.kind === 'project' && selection.id === project.id}
                    className={`border px-2.5 py-1.5 font-jetbrains text-[10px] transition-colors ${
                      selection?.kind === 'project' && selection.id === project.id
                        ? 'border-[#648BFF] text-[#F0F2F5]'
                        : 'border-[#1B2230] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
                    }`}
                  >
                    {project.title}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToMatrix}
              className="mt-5 border border-[#1B2230] px-3 py-2 font-jetbrains text-[11px] text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
            >
              Jump to Engineering Matrix
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function FilterChip({
  label,
  pressed,
  onClick,
  accent,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
  accent?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={`border px-3 py-1.5 font-jetbrains text-[10px] tracking-[0.05em] transition-colors ${
        pressed
          ? 'border-[#648BFF] bg-[#131926] text-[#F0F2F5]'
          : 'border-[#1B2230] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
      }`}
      style={pressed && accent ? { borderColor: accent } : undefined}
    >
      {label}
    </button>
  );
}

function DetailPanel({
  eyebrow,
  accent,
  title,
  body,
  onClear,
  children,
}: {
  eyebrow: string;
  accent: string;
  title: string;
  body: string;
  onClear: () => void;
  children?: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <p className="font-jetbrains text-xs tracking-[0.08em]" style={{ color: accent }}>
          {eyebrow}
        </p>
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear selection"
          className="inline-flex h-8 w-8 items-center justify-center border border-[#1B2230] text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <h3 className="mt-2 font-antonio text-3xl font-bold tracking-tight text-[#F0F2F5]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{body}</p>
      {children}
    </div>
  );
}
