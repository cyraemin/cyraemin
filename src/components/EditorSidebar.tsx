import { useMemo, useState } from 'react';
import {
  BarChart3,
  FolderGit2,
  Layers,
  Link2,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  User,
  FileText,
  X,
} from 'lucide-react';
import { ACCENT_PALETTES, TECH_CATALOG, TECH_CATEGORIES } from '../data/presets';
import {
  BannerStyle,
  EditorSection,
  ProfileConfig,
  StackDisplayStyle,
  TechCategory,
} from '../types/profile';

interface EditorSidebarProps {
  config: ProfileConfig;
  activeSection: EditorSection;
  onSectionChange: (section: EditorSection) => void;
  onChange: (updater: (prev: ProfileConfig) => ProfileConfig) => void;
  onReset: () => void;
}

const SECTIONS: { id: EditorSection; label: string; icon: typeof User }[] = [
  { id: 'identity', label: 'Identity', icon: User },
  { id: 'about', label: 'About', icon: FileText },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'socials', label: 'Socials', icon: Link2 },
  { id: 'style', label: 'Style', icon: Palette },
];

const BANNER_OPTIONS: { id: BannerStyle; label: string; desc: string }[] = [
  { id: 'sakura', label: 'Pixel Noir', desc: 'Isolated catgirl artwork, talking folders & pitch-black canvas' },
  { id: 'wave', label: 'Wave Banner', desc: 'Full-width gradient wave SVG header' },
  { id: 'editorial', label: 'Editorial', desc: 'Clean oversized typography intro' },
  { id: 'terminal', label: 'Terminal', desc: 'Monospace whoami command block' },
  { id: 'minimal', label: 'Minimal', desc: 'Simple Markdown heading & divider' },
];

const STACK_STYLE_OPTIONS: { id: StackDisplayStyle; label: string }[] = [
  { id: 'icons', label: 'Icon Grid' },
  { id: 'badges', label: 'Flat Badges' },
  { id: 'text', label: 'Grouped List' },
];

const inputClass =
  'w-full rounded-md border border-[#d0d7de] bg-white px-3 py-2 text-sm text-[#1f2328] placeholder-[#656d76]/70 transition-colors focus:border-[#2f81f7] focus:outline-none focus:ring-2 focus:ring-[#2f81f7]/20 dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:placeholder-[#8b949e]/60 dark:focus:border-[#2f81f7]';

const labelClass = 'block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3] mb-1.5';

function ToggleRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onToggle: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(!checked)}
      role="switch"
      aria-checked={checked}
      className="flex w-full items-start justify-between gap-4 py-2.5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] rounded-sm"
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-[#1f2328] dark:text-[#e6edf3]">
          {label}
        </div>
        {description && (
          <div className="text-xs text-[#656d76] dark:text-[#8b949e] mt-0.5">
            {description}
          </div>
        )}
      </div>
      <span
        className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-150 ${
          checked
            ? 'bg-[#1f883d] dark:bg-[#238636]'
            : 'bg-[#d0d7de] dark:bg-[#30363d]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform duration-150 mt-0.5 ${
            checked ? 'translate-x-4.5' : 'translate-x-0.5'
          }`}
        />
      </span>
    </button>
  );
}

export function EditorSidebar({
  config,
  activeSection,
  onSectionChange,
  onChange,
  onReset,
}: EditorSidebarProps) {
  const [techSearch, setTechSearch] = useState('');
  const [techCat, setTechCat] = useState<'All' | TechCategory>('All');
  const [newTypingLine, setNewTypingLine] = useState('');

  const filteredTech = useMemo(() => {
    const q = techSearch.trim().toLowerCase();
    return TECH_CATALOG.filter((item) => {
      const catOk = techCat === 'All' || item.category === techCat;
      const queryOk = !q || item.name.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [techSearch, techCat]);

  const cleanUser = config.username.trim().replace(/^@/, '') || 'your-username';

  const updateField = <K extends keyof ProfileConfig>(
    key: K,
    value: ProfileConfig[K]
  ) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const toggleTech = (id: string) => {
    onChange((prev) => {
      const exists = prev.selectedTech.includes(id);
      return {
        ...prev,
        selectedTech: exists
          ? prev.selectedTech.filter((t) => t !== id)
          : [...prev.selectedTech, id],
      };
    });
  };

  const addBullet = () => {
    onChange((prev) => ({
      ...prev,
      bioBullets: [
        ...prev.bioBullets,
        { id: `b-${Date.now()}`, label: 'Currently', text: '' },
      ],
    }));
  };

  const addProject = () => {
    onChange((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `p-${Date.now()}`,
          name: 'New Project',
          repo: `${cleanUser}/new-project`,
          description: 'Describe what this project solves in one line.',
          language: 'TypeScript',
          url: `https://github.com/${cleanUser}/new-project`,
        },
      ],
    }));
  };

  const addTypingLine = () => {
    const text = newTypingLine.trim();
    if (!text) return;
    onChange((prev) => ({ ...prev, typingLines: [...prev.typingLines, text] }));
    setNewTypingLine('');
  };

  return (
    <aside className="flex w-full lg:w-[390px] xl:w-[410px] shrink-0 flex-col border-b lg:border-b-0 lg:border-r border-[#d0d7de] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      {/* Section Tabs */}
      <div className="flex items-center gap-0.5 overflow-x-auto border-b border-[#d0d7de] px-2 py-2 dark:border-[#30363d] studio-scroll">
        {SECTIONS.map(({ id, label, icon: Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSectionChange(id)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] ${
                active
                  ? 'bg-[#f6f8fa] text-[#1f2328] dark:bg-[#0d1117] dark:text-[#e6edf3]'
                  : 'text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-5 studio-scroll">
        {activeSection === 'identity' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                Profile Identity
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Special repository:{' '}
                <span className="font-mono text-[#0969da] dark:text-[#58a6ff]">
                  {cleanUser}/{cleanUser}
                </span>
              </p>
            </div>

            <div>
              <label htmlFor="gh-username" className={labelClass}>
                GitHub Username
              </label>
              <input
                id="gh-username"
                type="text"
                value={config.username}
                onChange={(e) => updateField('username', e.target.value)}
                placeholder="octocat"
                className={`${inputClass} font-mono`}
              />
              <p className="mt-1 text-[11px] text-[#656d76] dark:text-[#8b949e]">
                Name your GitHub repo exactly like this so your README appears on your profile page.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="greeting" className={labelClass}>
                  Greeting
                </label>
                <input
                  id="greeting"
                  type="text"
                  value={config.greeting}
                  onChange={(e) => updateField('greeting', e.target.value)}
                  placeholder="Hi, I am"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="display-name" className={labelClass}>
                  Display Name
                </label>
                <input
                  id="display-name"
                  type="text"
                  value={config.displayName}
                  onChange={(e) => updateField('displayName', e.target.value)}
                  placeholder="Alex Rivera"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subtitle" className={labelClass}>
                Headline / Intro
              </label>
              <textarea
                id="subtitle"
                rows={2}
                value={config.subtitle}
                onChange={(e) => updateField('subtitle', e.target.value)}
                placeholder="Building thoughtful web apps and developer tools."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="role" className={labelClass}>
                  Role
                </label>
                <input
                  id="role"
                  type="text"
                  value={config.currentRole}
                  onChange={(e) => updateField('currentRole', e.target.value)}
                  placeholder="Software Engineer"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="company" className={labelClass}>
                  Company / Team
                </label>
                <input
                  id="company"
                  type="text"
                  value={config.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="location" className={labelClass}>
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  value={config.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="Singapore"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pronouns" className={labelClass}>
                  Pronouns
                </label>
                <input
                  id="pronouns"
                  type="text"
                  value={config.pronouns}
                  onChange={(e) => updateField('pronouns', e.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="availability" className={labelClass}>
                Status Line
              </label>
              <input
                id="availability"
                type="text"
                value={config.availability}
                onChange={(e) => updateField('availability', e.target.value)}
                placeholder="Open to collaboration"
                className={inputClass}
              />
            </div>

            <div className="pt-3 border-t border-[#d0d7de] dark:border-[#30363d]">
              <ToggleRow
                label="Animated typing line"
                description="Cycles through rotating taglines under your header"
                checked={config.enableTyping}
                onToggle={(v) => updateField('enableTyping', v)}
              />

              {config.enableTyping && (
                <div className="mt-2 space-y-2">
                  {config.typingLines.map((line, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={line}
                        onChange={(e) => {
                          const next = [...config.typingLines];
                          next[idx] = e.target.value;
                          updateField('typingLines', next);
                        }}
                        className={`${inputClass} py-1.5 text-xs`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'typingLines',
                            config.typingLines.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Remove typing line"
                        className="p-1.5 text-[#656d76] hover:text-[#cf222e] dark:text-[#8b949e] dark:hover:text-[#f85149] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newTypingLine}
                      onChange={(e) => setNewTypingLine(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addTypingLine();
                        }
                      }}
                      placeholder="Add another rotating tagline..."
                      className={`${inputClass} py-1.5 text-xs`}
                    />
                    <button
                      type="button"
                      onClick={addTypingLine}
                      className="rounded-md border border-[#d0d7de] px-2.5 py-1.5 text-xs font-medium text-[#1f2328] hover:bg-[#f6f8fa] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#30363d] dark:text-[#e6edf3] dark:hover:bg-[#21262d]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeSection === 'about' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                About You
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Short bullet lines that give visitors context in seconds.
              </p>
            </div>

            <div className="divide-y divide-[#d0d7de] dark:divide-[#30363d]">
              {config.bioBullets.map((bullet, idx) => (
                <div key={bullet.id} className="py-3 first:pt-0 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={bullet.label}
                      onChange={(e) => {
                        const next = [...config.bioBullets];
                        next[idx] = { ...bullet, label: e.target.value };
                        updateField('bioBullets', next);
                      }}
                      placeholder="Label (e.g. Learning)"
                      className={`${inputClass} py-1.5 text-xs font-medium`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'bioBullets',
                          config.bioBullets.filter((b) => b.id !== bullet.id)
                        )
                      }
                      aria-label="Remove bullet"
                      className="p-1.5 text-[#656d76] hover:text-[#cf222e] dark:text-[#8b949e] dark:hover:text-[#f85149] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={bullet.text}
                    onChange={(e) => {
                      const next = [...config.bioBullets];
                      next[idx] = { ...bullet, text: e.target.value };
                      updateField('bioBullets', next);
                    }}
                    placeholder="Write a short sentence..."
                    className={`${inputClass} py-1.5 text-xs`}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addBullet}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-[#d0d7de] px-3 py-2 text-xs font-medium text-[#1f2328] hover:border-[#2f81f7] hover:text-[#0969da] transition-colors cursor-pointer dark:border-[#30363d] dark:text-[#e6edf3] dark:hover:border-[#58a6ff] dark:hover:text-[#58a6ff]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Bullet Line</span>
            </button>

            <div className="pt-3 border-t border-[#d0d7de] dark:border-[#30363d] divide-y divide-[#d0d7de] dark:divide-[#30363d]">
              <ToggleRow
                label="Show Experience & Leadership"
                description="AWS Student Builder Community Leader, internships"
                checked={config.showExperience}
                onToggle={(v) => updateField('showExperience', v)}
              />
              <ToggleRow
                label="Show Education"
                description="University, ISC, and ICSE highlights"
                checked={config.showEducation}
                onToggle={(v) => updateField('showEducation', v)}
              />
              <ToggleRow
                label="Show Certifications & Achievements"
                description="IBM, Google Cloud, IIT Hyderabad, hackathons & awards"
                checked={config.showCertifications}
                onToggle={(v) => updateField('showCertifications', v)}
              />
              <ToggleRow
                label="Include JSON profile snippet"
                description="Adds a compact code block summarizing your focus"
                checked={config.showTerminalWhoami}
                onToggle={(v) => updateField('showTerminalWhoami', v)}
              />
            </div>

            <div className="pt-3 border-t border-[#d0d7de] dark:border-[#30363d] space-y-3">
              <ToggleRow
                label="Show quote block"
                description="A favorite short line above your social links"
                checked={config.showQuote}
                onToggle={(v) => updateField('showQuote', v)}
              />
              {config.showQuote && (
                <>
                  <textarea
                    rows={2}
                    value={config.quoteText}
                    onChange={(e) => updateField('quoteText', e.target.value)}
                    placeholder="Quote text"
                    className={`${inputClass} text-xs resize-none`}
                  />
                  <input
                    type="text"
                    value={config.quoteAuthor}
                    onChange={(e) => updateField('quoteAuthor', e.target.value)}
                    placeholder="Author"
                    className={`${inputClass} py-1.5 text-xs`}
                  />
                </>
              )}
            </div>
          </div>
        )}

        {activeSection === 'stack' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <div className="flex items-baseline justify-between">
                <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  Tech Stack
                </h2>
                <span className="text-xs font-mono tabular-nums text-[#656d76] dark:text-[#8b949e]">
                  {config.selectedTech.length} selected
                </span>
              </div>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Choose the tools you enjoy working with.
              </p>
            </div>

            <div>
              <span className={labelClass}>Display Style</span>
              <div className="grid grid-cols-3 gap-1 rounded-md bg-[#f6f8fa] p-1 dark:bg-[#0d1117]">
                {STACK_STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('stackStyle', opt.id)}
                    className={`rounded px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      config.stackStyle === opt.id
                        ? 'bg-white text-[#1f2328] shadow-xs dark:bg-[#21262d] dark:text-[#e6edf3]'
                        : 'text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#656d76] dark:text-[#8b949e]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={techSearch}
                onChange={(e) => setTechSearch(e.target.value)}
                placeholder="Filter languages, frameworks, tools..."
                className={`${inputClass} pl-8 py-1.5 text-xs`}
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {(['All', ...TECH_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTechCat(cat)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    techCat === cat
                      ? 'bg-[#2f81f7] text-white'
                      : 'text-[#656d76] hover:bg-[#f6f8fa] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:bg-[#21262d] dark:hover:text-[#e6edf3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {filteredTech.map((item) => {
                const selected = config.selectedTech.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleTech(item.id)}
                    className={`flex items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] ${
                      selected
                        ? 'border-[#2f81f7] bg-[#ddf4ff]/60 text-[#0969da] dark:border-[#388bfd] dark:bg-[#1f6feb]/15 dark:text-[#79c0ff]'
                        : 'border-[#d0d7de] bg-white text-[#1f2328] hover:bg-[#f6f8fa] dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#c9d1d9] dark:hover:bg-[#21262d]'
                    }`}
                  >
                    <span
                      className="inline-flex h-5 w-6 shrink-0 items-center justify-center rounded text-[10px] font-mono font-semibold"
                      style={{
                        backgroundColor: `#${item.badgeColor}`,
                        color: `#${item.textColor}`,
                      }}
                    >
                      {item.shortCode}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeSection === 'projects' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                Featured Projects
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Rendered as a crisp Markdown showcase table.
              </p>
            </div>

            <ToggleRow
              label="Show projects table"
              checked={config.showProjects}
              onToggle={(v) => updateField('showProjects', v)}
            />

            {config.showProjects && (
              <>
                <div className="divide-y divide-[#d0d7de] dark:divide-[#30363d]">
                  {config.projects.map((project, idx) => (
                    <div key={project.id} className="py-4 first:pt-1 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[#656d76] dark:text-[#8b949e]">
                          Project {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateField(
                              'projects',
                              config.projects.filter((p) => p.id !== project.id)
                            )
                          }
                          aria-label="Remove project"
                          className="p-1 text-[#656d76] hover:text-[#cf222e] dark:text-[#8b949e] dark:hover:text-[#f85149] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={project.name}
                          onChange={(e) => {
                            const next = [...config.projects];
                            next[idx] = { ...project, name: e.target.value };
                            updateField('projects', next);
                          }}
                          placeholder="Project name"
                          className={`${inputClass} py-1.5 text-xs font-medium`}
                        />
                        <input
                          type="text"
                          value={project.language}
                          onChange={(e) => {
                            const next = [...config.projects];
                            next[idx] = { ...project, language: e.target.value };
                            updateField('projects', next);
                          }}
                          placeholder="Language"
                          className={`${inputClass} py-1.5 text-xs font-mono`}
                        />
                      </div>
                      <input
                        type="text"
                        value={project.description}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...project, description: e.target.value };
                          updateField('projects', next);
                        }}
                        placeholder="Short one-line description"
                        className={`${inputClass} py-1.5 text-xs`}
                      />
                      <input
                        type="text"
                        value={project.url}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...project, url: e.target.value };
                          updateField('projects', next);
                        }}
                        placeholder="GitHub repo: https://github.com/username/repo"
                        className={`${inputClass} py-1.5 text-xs font-mono`}
                      />
                      <input
                        type="text"
                        value={project.liveUrl ?? ''}
                        onChange={(e) => {
                          const next = [...config.projects];
                          next[idx] = { ...project, liveUrl: e.target.value };
                          updateField('projects', next);
                        }}
                        placeholder="Live app URL (optional)"
                        className={`${inputClass} py-1.5 text-xs font-mono`}
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-[#d0d7de] px-3 py-2 text-xs font-medium text-[#1f2328] hover:border-[#2f81f7] hover:text-[#0969da] transition-colors cursor-pointer dark:border-[#30363d] dark:text-[#e6edf3] dark:hover:border-[#58a6ff] dark:hover:text-[#58a6ff]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </>
            )}
          </div>
        )}

        {activeSection === 'stats' && (
          <div className="space-y-2">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                GitHub Activity & Widgets
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Embedded widgets automatically pull live numbers once committed to GitHub.
              </p>
            </div>

            <div className="divide-y divide-[#d0d7de] dark:divide-[#30363d]">
              <ToggleRow
                label="Profile views badge"
                description="Subtle hit counter right beneath your intro"
                checked={config.stats.showProfileViews}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showProfileViews: v })
                }
              />
              <ToggleRow
                label="GitHub stats card"
                description="Stars, commits, pull requests, and issues"
                checked={config.stats.showStatsCard}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showStatsCard: v })
                }
              />
              <ToggleRow
                label="Top languages card"
                description="Compact breakdown of most-used languages"
                checked={config.stats.showTopLanguages}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showTopLanguages: v })
                }
              />
              <ToggleRow
                label="Contribution streak"
                description="Total commits, current streak, and longest streak"
                checked={config.stats.showStreak}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showStreak: v })
                }
              />
              <ToggleRow
                label="Activity line graph"
                description="Wide contribution trend graph across recent days"
                checked={config.stats.showActivityGraph}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showActivityGraph: v })
                }
              />
              <ToggleRow
                label="Profile trophies row"
                description="Milestone badges from GitHub Profile Trophy"
                checked={config.stats.showTrophies}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, showTrophies: v })
                }
              />
            </div>

            <div className="pt-3 border-t border-[#d0d7de] dark:border-[#30363d] divide-y divide-[#d0d7de] dark:divide-[#30363d]">
              <ToggleRow
                label="Include private commits"
                description="Passes count_private=true to the stats widget"
                checked={config.stats.includePrivateCommits}
                onToggle={(v) =>
                  updateField('stats', {
                    ...config.stats,
                    includePrivateCommits: v,
                  })
                }
              />
              <ToggleRow
                label="Hide widget borders"
                description="Seamless borderless cards for cleaner layouts"
                checked={config.stats.hideBorder}
                onToggle={(v) =>
                  updateField('stats', { ...config.stats, hideBorder: v })
                }
              />
            </div>
          </div>
        )}

        {activeSection === 'socials' && (
          <div className="space-y-3">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                Connect & Links
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Leave any field blank to omit its badge from your README.
              </p>
            </div>

            {(
              [
                ['linkedin', 'LinkedIn', 'username'],
                ['twitter', 'X / Twitter', 'handle'],
                ['website', 'Portfolio / Website', 'https://yoursite.dev'],
                ['email', 'Email', 'you@domain.com'],
                ['youtube', 'YouTube', 'channel handle'],
                ['discord', 'Discord', 'username'],
                ['devto', 'Dev.to', 'username'],
                ['medium', 'Medium', 'username'],
                ['instagram', 'Instagram', 'username'],
                ['substack', 'Substack', 'handle (e.g. cyraemin11)'],
                ['buymeacoffee', 'Buy Me a Coffee', 'username'],
              ] as const
            ).map(([key, label, placeholder]) => (
              <div key={key}>
                <label htmlFor={`social-${key}`} className={labelClass}>
                  {label}
                </label>
                <input
                  id={`social-${key}`}
                  type="text"
                  value={config.socials[key]}
                  onChange={(e) =>
                    updateField('socials', {
                      ...config.socials,
                      [key]: e.target.value,
                    })
                  }
                  placeholder={placeholder}
                  className={`${inputClass} py-1.5 text-xs font-mono`}
                />
              </div>
            ))}
          </div>
        )}

        {activeSection === 'style' && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-[#d0d7de] dark:border-[#30363d]">
              <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                Layout & Visual Theme
              </h2>
              <p className="mt-1 text-xs text-[#656d76] dark:text-[#8b949e]">
                Customize how your header banner and stats cards look.
              </p>
            </div>

            <div className="space-y-2">
              <span className={labelClass}>Header Style</span>
              <div className="grid grid-cols-1 gap-1.5">
                {BANNER_OPTIONS.map((opt) => {
                  const selected = config.bannerStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateField('bannerStyle', opt.id)}
                      className={`rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#2f81f7] bg-[#ddf4ff]/50 dark:border-[#388bfd] dark:bg-[#1f6feb]/15'
                          : 'border-[#d0d7de] hover:bg-[#f6f8fa] dark:border-[#30363d] dark:hover:bg-[#21262d]'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                        {opt.label}
                      </div>
                      <div className="text-[11px] text-[#656d76] dark:text-[#8b949e]">
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className={labelClass}>Color Palette</span>
              <div className="grid grid-cols-2 gap-1.5">
                {ACCENT_PALETTES.map((pal) => {
                  const selected = config.paletteId === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => updateField('paletteId', pal.id)}
                      className={`flex items-center gap-2.5 rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#2f81f7] bg-[#f6f8fa] dark:border-[#388bfd] dark:bg-[#0d1117]'
                          : 'border-[#d0d7de] hover:bg-[#f6f8fa] dark:border-[#30363d] dark:hover:bg-[#21262d]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-sm"
                        style={{
                          background: `linear-gradient(135deg, ${pal.darkBg} 0%, ${pal.primary} 100%)`,
                        }}
                      />
                      <span className="text-xs font-medium text-[#1f2328] dark:text-[#e6edf3] truncate">
                        {pal.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#d0d7de] dark:border-[#30363d] divide-y divide-[#d0d7de] dark:divide-[#30363d]">
              <ToggleRow
                label="ASCII bunny & moonlit box"
                description="Decorative bordered poem box inspired by retro pixel profiles"
                checked={config.showAsciiBox}
                onToggle={(v) => updateField('showAsciiBox', v)}
              />
              <ToggleRow
                label="Sakura ribbon dividers"
                description="Delicate ♡ and ✿ separators between sections"
                checked={config.useSakuraDividers}
                onToggle={(v) => updateField('useSakuraDividers', v)}
              />
              <ToggleRow
                label="Center-align header & badges"
                description="Balanced layout matching most popular profile READMEs"
                checked={config.alignHeaderCenter}
                onToggle={(v) => updateField('alignHeaderCenter', v)}
              />
            </div>

            {config.showAsciiBox && (
              <div>
                <label htmlFor="ascii-jp" className={labelClass}>
                  Decorative Box Header Line
                </label>
                <input
                  id="ascii-jp"
                  type="text"
                  value={config.asciiJapanese}
                  onChange={(e) => updateField('asciiJapanese', e.target.value)}
                  placeholder="・ さくら ✿ サイラ ・"
                  className={`${inputClass} py-1.5 text-xs`}
                />
              </div>
            )}

            <div>
              <label htmlFor="footer-note" className={labelClass}>
                Footer Note
              </label>
              <input
                id="footer-note"
                type="text"
                value={config.footerNote}
                onChange={(e) => updateField('footerNote', e.target.value)}
                placeholder="Thanks for visiting my profile."
                className={`${inputClass} py-1.5 text-xs`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Subtle Bottom Action Row */}
      <div className="flex items-center justify-between border-t border-[#d0d7de] px-5 py-3 dark:border-[#30363d]">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#656d76] hover:text-[#1f2328] transition-colors cursor-pointer dark:text-[#8b949e] dark:hover:text-[#e6edf3]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset defaults</span>
        </button>
        <span className="text-[11px] font-mono text-[#656d76] dark:text-[#8b949e]">
          Saved locally
        </span>
      </div>
    </aside>
  );
}
