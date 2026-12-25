import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Moon,
  Sun,
  GitBranch,
  Star,
  BookOpen,
  Award,
} from 'lucide-react';
import { getPaletteById, TECH_CATALOG } from '../data/presets';
import { PreviewTheme, ProfileConfig, TechItem } from '../types/profile';

interface ProfilePreviewProps {
  config: ProfileConfig;
  markdown: string;
  previewTheme: PreviewTheme;
  onToggleTheme: () => void;
  onCopy: () => void;
  copied: boolean;
}

function TypingLine({
  lines,
  color,
  centered,
}: {
  lines: string[];
  color: string;
  centered: boolean;
}) {
  const validLines = useMemo(
    () => lines.map((l) => l.trim()).filter(Boolean),
    [lines]
  );
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLineIdx(0);
    setCharCount(0);
    setDeleting(false);
  }, [validLines.join('|')]);

  useEffect(() => {
    if (validLines.length === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCharCount(validLines[0].length);
      return;
    }

    const current = validLines[lineIdx % validLines.length];
    let delay = deleting ? 28 : 52;

    if (!deleting && charCount === current.length) {
      delay = 1700;
    } else if (deleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setLineIdx((i) => (i + 1) % validLines.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [validLines, lineIdx, charCount, deleting]);

  if (validLines.length === 0) return null;
  const current = validLines[lineIdx % validLines.length];
  const visible = current.slice(0, charCount);

  return (
    <div
      className={`font-mono text-sm sm:text-base font-medium min-h-[1.6rem] ${
        centered ? 'text-center' : 'text-left'
      }`}
      style={{ color }}
    >
      <span>{visible || '\u00A0'}</span>
      <span
        className="typing-cursor"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
    </div>
  );
}

function WaveBannerSvg({
  title,
  subtitle,
  gradientStops,
}: {
  title: string;
  subtitle: string;
  gradientStops: string[];
}) {
  const gradId = 'markfolio-wave-grad';
  return (
    <svg
      viewBox="0 0 900 200"
      className="block w-full h-auto rounded-md overflow-hidden"
      role="img"
      aria-label={`${title} header banner`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={`#${gradientStops[0] || '0d1117'}`} />
          <stop offset="55%" stopColor={`#${gradientStops[1] || '0d2b45'}`} />
          <stop offset="100%" stopColor={`#${gradientStops[2] || '1f6feb'}`} />
        </linearGradient>
      </defs>
      <rect width="900" height="200" fill={`url(#${gradId})`} />
      <path
        d="M0,145 C180,190 360,115 540,155 C720,195 820,130 900,148 L900,200 L0,200 Z"
        fill="rgba(255,255,255,0.08)"
      />
      <path
        d="M0,165 C220,125 420,205 680,155 C790,134 850,152 900,162 L900,200 L0,200 Z"
        fill="rgba(255,255,255,0.12)"
      />
      <text
        x="450"
        y="94"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="42"
        fontWeight="700"
        fontFamily="Bricolage Grotesque, DM Sans, sans-serif"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x="450"
          y="128"
          textAnchor="middle"
          fill="rgba(255,255,255,0.88)"
          fontSize="17"
          fontWeight="500"
          fontFamily="DM Sans, sans-serif"
        >
          {subtitle}
        </text>
      )}
    </svg>
  );
}

export function ProfilePreview({
  config,
  markdown,
  previewTheme,
  onToggleTheme,
  onCopy,
  copied,
}: ProfilePreviewProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'raw'>('preview');

  const palette = getPaletteById(config.paletteId);
  const username = config.username.trim().replace(/^@/, '') || 'your-username';
  const fullName = config.displayName.trim() || username;
  const headingText = config.greeting.trim()
    ? `${config.greeting.trim()} ${fullName}`
    : fullName;
  const centered = config.alignHeaderCenter;
  const isDark = previewTheme === 'dark';

  const selectedTech = useMemo(
    () =>
      config.selectedTech
        .map((id) => TECH_CATALOG.find((t) => t.id === id))
        .filter((item): item is TechItem => Boolean(item)),
    [config.selectedTech]
  );

  const groupedTech = useMemo(() => {
    const map = new Map<string, TechItem[]>();
    selectedTech.forEach((item) => {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, [selectedTech]);

  const activeSocials = useMemo(() => {
    const entries: { label: string; color: string; text: string; href: string }[] = [
      { label: 'GitHub', color: '#181717', text: '#ffffff', href: `https://github.com/${username}` },
    ];
    if (config.socials.linkedin.trim()) {
      const handle = config.socials.linkedin.trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\//i, '').replace(/^in\//, '').replace(/\/+$/, '');
      entries.push({ label: 'LinkedIn', color: '#0A66C2', text: '#ffffff', href: `https://www.linkedin.com/in/${handle}/` });
    }
    if (config.socials.twitter.trim()) {
      const handle = config.socials.twitter.trim().replace(/^@/, '');
      entries.push({ label: 'X', color: '#000000', text: '#ffffff', href: `https://x.com/${handle}` });
    }
    if (config.socials.website.trim()) {
      const href = config.socials.website.startsWith('http') ? config.socials.website.trim() : `https://${config.socials.website.trim()}`;
      const isPoetrySite = /cyra-emin|canva/i.test(href);
      entries.push({
        label: isPoetrySite ? 'Poetry' : 'Portfolio',
        color: `#${palette.badgeColor}`,
        text: '#ffffff',
        href,
      });
    }
    if (config.socials.email.trim())
      entries.push({ label: 'Email', color: '#EA4335', text: '#ffffff', href: `mailto:${config.socials.email.trim()}` });
    if (config.socials.youtube.trim())
      entries.push({ label: 'YouTube', color: '#FF0000', text: '#ffffff', href: `https://youtube.com/@${config.socials.youtube.trim().replace(/^@/, '')}` });
    if (config.socials.discord.trim())
      entries.push({ label: 'Discord', color: '#5865F2', text: '#ffffff', href: '#' });
    if (config.socials.devto.trim())
      entries.push({ label: 'Dev.to', color: '#0A0A0A', text: '#ffffff', href: `https://dev.to/${config.socials.devto.trim()}` });
    if (config.socials.medium.trim())
      entries.push({ label: 'Medium', color: '#12100E', text: '#ffffff', href: `https://medium.com/@${config.socials.medium.trim().replace(/^@/, '')}` });
    if (config.socials.instagram.trim())
      entries.push({ label: 'Instagram', color: '#E4405F', text: '#ffffff', href: `https://instagram.com/${config.socials.instagram.trim().replace(/^@/, '')}` });
    if (config.socials.substack.trim()) {
      const handle = config.socials.substack.trim().replace(/^@/, '').replace(/^https?:\/\/substack\.com\/@?/i, '').replace(/\/+$/, '');
      entries.push({ label: 'Substack', color: '#FF6719', text: '#ffffff', href: `https://substack.com/@${handle}` });
    }
    if (config.socials.buymeacoffee.trim())
      entries.push({
        label: 'Buy Me a Coffee',
        color: '#FFDD00',
        text: '#000000',
        href: `https://buymeacoffee.com/${config.socials.buymeacoffee.trim()}`,
      });
    return entries;
  }, [config.socials, palette.badgeColor, username]);

  const metaBits = [
    config.currentRole.trim()
      ? `${config.currentRole.trim()}${
          config.company.trim() ? ` at ${config.company.trim()}` : ''
        }`
      : '',
    config.location.trim(),
    config.pronouns.trim(),
  ].filter(Boolean);

  const isSakura = config.paletteId === 'sakura' && isDark;
  const surfaceBg = isSakura
    ? 'bg-[#050406] text-[#f4e8f0]'
    : isDark
    ? 'bg-[#0d1117] text-[#e6edf3]'
    : 'bg-white text-[#1f2328]';
  const subText = isSakura
    ? 'text-[#c4a7b9]'
    : isDark
    ? 'text-[#8b949e]'
    : 'text-[#656d76]';
  const borderCol = isSakura
    ? 'border-[#2e1929]'
    : isDark
    ? 'border-[#30363d]'
    : 'border-[#d0d7de]';
  const codeBg = isSakura
    ? 'bg-[#0c070b]'
    : isDark
    ? 'bg-[#161b22]'
    : 'bg-[#f6f8fa]';
  const cardBg = isSakura
    ? 'bg-[#0c070b]'
    : isDark
    ? 'bg-[#161b22]'
    : 'bg-[#f6f8fa]';
  const linkColor = isSakura
    ? 'text-[#ff9ec6]'
    : isDark
    ? 'text-[#58a6ff]'
    : 'text-[#0969da]';

  const hasAnyStatsWidget =
    config.stats.showStatsCard ||
    config.stats.showTopLanguages ||
    config.stats.showStreak ||
    config.stats.showActivityGraph ||
    config.stats.showTrophies;

  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f8fa] p-4 sm:p-6 lg:p-8 dark:bg-[#010409] studio-scroll">
      <div className="mx-auto max-w-[940px] space-y-4">
        {/* Workspace Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-mono text-[#1f2328] dark:text-[#e6edf3] truncate">
              <span className="truncate">{username}</span>
              <span className="text-[#656d76] dark:text-[#8b949e]">/</span>
              <span className="font-semibold text-[#0969da] dark:text-[#58a6ff]">
                README.md
              </span>
            </div>
            <p className="text-xs text-[#656d76] dark:text-[#8b949e] mt-0.5">
              Special profile repository preview
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center rounded-md bg-[#eaeef2] p-0.5 dark:bg-[#161b22]">
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'preview'
                    ? 'bg-white text-[#1f2328] shadow-xs dark:bg-[#30363d] dark:text-[#e6edf3]'
                    : 'text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]'
                }`}
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'raw'
                    ? 'bg-white text-[#1f2328] shadow-xs dark:bg-[#30363d] dark:text-[#e6edf3]'
                    : 'text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]'
                }`}
              >
                Raw
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d0d7de] bg-white text-[#1f2328] hover:bg-[#f6f8fa] transition-colors cursor-pointer dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:bg-[#21262d]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onCopy}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d0d7de] bg-white px-3 text-xs font-medium text-[#1f2328] hover:bg-[#f6f8fa] transition-colors whitespace-nowrap cursor-pointer dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:bg-[#21262d]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1a7f37] dark:text-[#3fb950]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Simulated GitHub README Sheet */}
        <article
          className={`rounded-lg border ${borderCol} ${surfaceBg} overflow-hidden transition-colors`}
        >
          {/* File header bar */}
          <div
            className={`flex items-center justify-between border-b ${borderCol} ${codeBg} px-4 py-2.5 text-xs font-mono ${subText}`}
          >
            <div className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {username} / README.md
              </span>
            </div>
            <span className="hidden sm:inline">
              Visible on github.com/{username}
            </span>
          </div>

          {viewMode === 'raw' ? (
            <pre
              className={`overflow-x-auto p-5 text-xs leading-relaxed font-mono ${surfaceBg} studio-scroll`}
            >
              <code>{markdown}</code>
            </pre>
          ) : (
            <div className="p-6 sm:p-9 space-y-8">
              {/* 1. Header */}
              <div className="space-y-4">
                {config.bannerStyle === 'sakura' && (
                  <div className="space-y-4">
                    {config.bannerImageUrl.trim() && (
                      <div className="mx-auto max-w-[660px] space-y-2">
                        <div className="overflow-hidden rounded-lg bg-[#050406]">
                          <img
                            src={config.bannerImageUrl}
                            alt={`${fullName} pixel-noir artwork`}
                            referrerPolicy="no-referrer"
                            className="block w-full h-auto max-h-[380px] object-contain mx-auto"
                          />
                        </div>
                        <div className={`flex items-center justify-between px-1 text-[11px] font-mono ${subText}`}>
                          <span>♡ {username} · pixel noir</span>
                          <a
                            href={config.bannerImageUrl}
                            download="artwork.jpg"
                            className={`${linkColor} hover:underline`}
                          >
                            Save artwork.jpg
                          </a>
                        </div>
                      </div>
                    )}
                    <h1
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                        centered ? 'text-center' : 'text-left'
                      }`}
                    >
                      {fullName}
                    </h1>
                  </div>
                )}

                {config.bannerStyle === 'wave' && (
                  <WaveBannerSvg
                    title={fullName}
                    subtitle={config.currentRole || 'Developer'}
                    gradientStops={palette.gradientHex.split(',')}
                  />
                )}

                {config.bannerStyle === 'terminal' && (
                  <div
                    className={`rounded-md border ${borderCol} ${codeBg} p-4 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto`}
                  >
                    <div>
                      <span style={{ color: palette.primary }}>$ whoami</span>
                    </div>
                    <div className="mt-1 mb-3">
                      {fullName} ({username})
                    </div>
                    {config.currentRole && (
                      <>
                        <div style={{ color: palette.primary }}>$ role</div>
                        <div className="mt-1 mb-3">
                          {config.currentRole}
                          {config.company ? ` @ ${config.company}` : ''}
                        </div>
                      </>
                    )}
                    {config.location && (
                      <>
                        <div style={{ color: palette.primary }}>$ location</div>
                        <div className="mt-1 mb-3">{config.location}</div>
                      </>
                    )}
                    {config.availability && (
                      <>
                        <div style={{ color: palette.primary }}>$ status</div>
                        <div className="mt-1">{config.availability}</div>
                      </>
                    )}
                  </div>
                )}

                {config.bannerStyle === 'editorial' && (
                  <div className={centered ? 'text-center' : 'text-left'}>
                    <h1
                      className={`text-3xl sm:text-4xl font-bold tracking-tight pb-3 border-b ${borderCol}`}
                    >
                      {headingText}
                    </h1>
                    {config.subtitle && (
                      <p className={`mt-3 text-base sm:text-lg ${subText}`}>
                        {config.subtitle}
                      </p>
                    )}
                  </div>
                )}

                {config.bannerStyle === 'minimal' && (
                  <h1
                    className={`text-2xl sm:text-3xl font-bold tracking-tight pb-2 border-b ${borderCol} ${
                      centered ? 'text-center' : 'text-left'
                    }`}
                  >
                    {headingText}
                  </h1>
                )}

                {/* Typing line + intro + meta + views */}
                {(config.enableTyping ||
                  (config.subtitle && config.bannerStyle !== 'editorial') ||
                  (metaBits.length > 0 && config.bannerStyle !== 'terminal') ||
                  config.stats.showProfileViews) && (
                  <div
                    className={`space-y-2.5 ${
                      centered ? 'text-center flex flex-col items-center' : 'text-left'
                    }`}
                  >
                    {config.enableTyping && (
                      <TypingLine
                        lines={config.typingLines}
                        color={palette.primary}
                        centered={centered}
                      />
                    )}
                    {config.subtitle && config.bannerStyle !== 'editorial' && (
                      <p className="max-w-2xl text-sm sm:text-[15px] leading-relaxed">
                        {config.subtitle}
                      </p>
                    )}
                    {metaBits.length > 0 && config.bannerStyle !== 'terminal' && (
                      <div
                        className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${subText} ${
                          centered ? 'justify-center' : 'justify-start'
                        }`}
                      >
                        {metaBits.map((bit, i) => (
                          <span key={i} className="inline-flex items-center gap-2">
                            {i > 0 && <span aria-hidden="true">·</span>}
                            <span>{bit}</span>
                          </span>
                        ))}
                      </div>
                    )}
                    {config.stats.showProfileViews && (
                      <div className="inline-flex items-center overflow-hidden rounded-sm text-[11px] font-mono">
                        <span className="bg-[#555] px-2 py-0.5 text-white">
                          Profile views
                        </span>
                        <span
                          className="px-2 py-0.5 font-semibold text-white tabular-nums"
                          style={{ backgroundColor: `#${palette.badgeColor}` }}
                        >
                          Live on GitHub
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {config.availability.trim() && config.bannerStyle !== 'terminal' && (
                  <div
                    className={`rounded-md border ${borderCol} ${cardBg} px-4 py-2.5 text-sm`}
                  >
                    <span className="font-semibold">Status:</span>{' '}
                    <span className={subText}>{config.availability}</span>
                  </div>
                )}
              </div>

              {/* 1.5 Sakura Divider & ASCII Bunny Box */}
              {config.useSakuraDividers && (
                <div
                  className="text-center text-xs sm:text-sm tracking-wide select-none"
                  style={{ color: palette.primary }}
                >
                  ♡ · · ✿ ───── ⋆⋅☆⋅⋆ ───── ✿ · · ♡
                </div>
              )}

              {config.showAsciiBox && (
                <div
                  className={`mx-auto max-w-[560px] rounded-lg border ${borderCol} ${cardBg} px-5 py-5 text-center font-mono text-xs sm:text-[13px] leading-relaxed whitespace-pre`}
                >
                  <div style={{ color: palette.primary }}>
                    ╭─── ⋅ ♡ ⋅ ─── ⋆ ✿ ⋆ ─── ⋅ ♡ ⋅ ───╮
                  </div>
                  {config.asciiJapanese.trim() && (
                    <div className="mt-2 font-medium" style={{ color: palette.primary }}>
                      {config.asciiJapanese}
                    </div>
                  )}
                  <div className={`mt-2 whitespace-pre-wrap text-xs sm:text-sm italic ${isSakura ? 'text-[#f4e8f0]' : ''}`}>
                    {config.quoteText || config.subtitle || 'Underneath the moonlit sky, beneath a blanket of stars.'}
                  </div>
                  <div className={`mt-3 text-xs leading-tight ${isSakura ? 'text-[#ffd6e7]' : ''}`}>
                    <div>(\__/)         (\__/)</div>
                    <div>( •.• )       ( •.• )</div>
                    <div>(づ <span style={{ color: palette.primary }}>♡</span>           <span style={{ color: palette.primary }}>♡</span> c)</div>
                  </div>
                  <div className="mt-3" style={{ color: palette.primary }}>
                    ╰─── ⋅ ♡ ⋅ ─── ⋆ ✿ ⋆ ─── ⋅ ♡ ⋅ ───╯
                  </div>
                </div>
              )}

              {config.bannerStyle === 'sakura' && (
                <div
                  className={`mx-auto max-w-[560px] rounded-lg border ${borderCol} ${cardBg} px-5 py-4 font-mono text-xs leading-relaxed`}
                >
                  <div className="font-semibold mb-1.5" style={{ color: palette.primary }}>
                    ~/{username}/
                  </div>
                  <div className={`space-y-1 ${subText}`}>
                    <div>
                      <span style={{ color: palette.primary }}>├── dreams/</span>
                      <span className="ml-3">→ visuals in my head waiting to become code</span>
                    </div>
                    <div>
                      <span style={{ color: palette.primary }}>├── poetry/</span>
                      <span className="ml-3">→ soft verses woven into what I build</span>
                    </div>
                    <div>
                      <span style={{ color: palette.primary }}>├── projects/</span>
                      <span className="ml-1">→ Velora, PAUSE &amp; Movie Recommendation System</span>
                    </div>
                    <div>
                      <span style={{ color: palette.primary }}>└── learning/</span>
                      <span className="ml-1">→ exploring Deep Learning &amp; practicing DSA</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. About Me */}
              {(config.bioBullets.some((b) => b.label.trim() || b.text.trim()) ||
                (config.showTerminalWhoami &&
                  config.bannerStyle !== 'terminal')) && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/about' : 'About Me'}
                  </h2>

                  {config.showTerminalWhoami &&
                    config.bannerStyle !== 'terminal' && (
                      <pre
                        className={`rounded-md border ${borderCol} ${codeBg} p-4 text-xs font-mono leading-relaxed overflow-x-auto`}
                      >
                        <code>
                          {JSON.stringify(
                            {
                              name: fullName,
                              username,
                              role: config.currentRole || 'Developer',
                              location: config.location || 'Earth',
                              focus: selectedTech.slice(0, 4).map((t) => t.name),
                            },
                            null,
                            2
                          )}
                        </code>
                      </pre>
                    )}

                  <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                    {config.bioBullets
                      .filter((b) => b.label.trim() || b.text.trim())
                      .map((bullet) => (
                        <li key={bullet.id}>
                          {bullet.label.trim() && (
                            <strong className="font-semibold">
                              {bullet.label.trim()}:{' '}
                            </strong>
                          )}
                          <span>{bullet.text.trim()}</span>
                        </li>
                      ))}
                  </ul>
                </section>
              )}

              {/* 3. Tech Stack */}
              {selectedTech.length > 0 && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/tech-stack' : 'Tech Stack'}
                  </h2>

                  {config.stackStyle === 'icons' && (
                    <div
                      className={`flex flex-wrap gap-2.5 ${
                        centered ? 'justify-center' : 'justify-start'
                      }`}
                    >
                      {selectedTech.map((item) => (
                        <div
                          key={item.id}
                          title={item.name}
                          className="flex h-11 w-11 items-center justify-center rounded-lg font-mono text-xs font-bold shadow-xs transition-transform duration-150 hover:-translate-y-0.5"
                          style={{
                            backgroundColor: `#${item.badgeColor}`,
                            color: `#${item.textColor}`,
                          }}
                        >
                          {item.shortCode}
                        </div>
                      ))}
                    </div>
                  )}

                  {config.stackStyle === 'badges' && (
                    <div
                      className={`flex flex-wrap gap-2 ${
                        centered ? 'justify-center' : 'justify-start'
                      }`}
                    >
                      {selectedTech.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: `#${item.badgeColor}`,
                            color: `#${item.textColor}`,
                          }}
                        >
                          <span className="font-mono text-[10px] opacity-85">
                            {item.shortCode}
                          </span>
                          <span>{item.name}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {config.stackStyle === 'text' && (
                    <ul className="list-disc pl-5 space-y-1.5 text-sm">
                      {groupedTech.map(([category, items]) => (
                        <li key={category}>
                          <strong className="font-semibold">{category}: </strong>
                          <span className={subText}>
                            {items.map((i) => i.name).join(' · ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {/* 4. Featured Projects */}
              {config.showProjects &&
                config.projects.some((p) => p.name.trim()) && (
                  <section className="space-y-3">
                    <h2
                      className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                        config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                      }`}
                    >
                      {config.bannerStyle === 'sakura' ? '~/projects' : 'Featured Projects'}
                    </h2>
                    <div className="overflow-x-auto">
                      <table className={`w-full border-collapse text-sm border ${borderCol}`}>
                        <thead>
                          <tr className={`${codeBg} border-b ${borderCol}`}>
                            <th className={`px-3 py-2 text-left font-semibold border-r ${borderCol}`}>
                              Project
                            </th>
                            <th className={`px-3 py-2 text-left font-semibold border-r ${borderCol}`}>
                              Description
                            </th>
                            <th className={`px-3 py-2 text-left font-semibold whitespace-nowrap border-r ${borderCol}`}>
                              Stack
                            </th>
                            <th className="px-3 py-2 text-left font-semibold whitespace-nowrap">
                              Links
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {config.projects
                            .filter((p) => p.name.trim())
                            .map((project, idx) => (
                              <tr
                                key={project.id}
                                className={`border-b last:border-b-0 ${borderCol} ${
                                  idx % 2 === 1 ? (isSakura ? 'bg-[#0c070b]/60' : isDark ? 'bg-[#161b22]/40' : 'bg-[#f6f8fa]/60') : ''
                                }`}
                              >
                                <td className={`px-3 py-2.5 font-semibold whitespace-nowrap border-r ${borderCol}`}>
                                  {project.name}
                                </td>
                                <td className={`px-3 py-2.5 border-r ${borderCol}`}>
                                  {project.description || 'Open-source project on GitHub.'}
                                </td>
                                <td className={`px-3 py-2.5 whitespace-nowrap border-r ${borderCol}`}>
                                  <code className={`rounded px-1.5 py-0.5 font-mono text-xs ${codeBg}`}>
                                    {project.language || 'Code'}
                                  </code>
                                </td>
                                <td className="px-3 py-2.5 whitespace-nowrap text-xs">
                                  <div className="inline-flex items-center gap-2">
                                    {project.liveUrl?.trim() && (
                                      <>
                                        <a
                                          href={project.liveUrl.trim()}
                                          target="_blank"
                                          rel="noreferrer"
                                          className={`inline-flex items-center gap-1 font-medium hover:underline ${linkColor}`}
                                        >
                                          Live
                                          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                                        </a>
                                        <span className={subText} aria-hidden="true">·</span>
                                      </>
                                    )}
                                    <a
                                      href={project.url.trim() || `https://github.com/${username}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className={`inline-flex items-center gap-1 font-medium hover:underline ${linkColor}`}
                                    >
                                      GitHub
                                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                                    </a>
                                  </div>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

              {/* 4.2 Experience & Leadership */}
              {config.showExperience && config.experience.length > 0 && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/experience' : 'Experience & Leadership'}
                  </h2>
                  <div className="space-y-3">
                    {config.experience.map((exp) => (
                      <div key={exp.id} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                          <div>
                            <strong className="font-semibold">{exp.role}</strong>
                            <span className={`mx-1.5 ${subText}`}>·</span>
                            <span className={linkColor}>{exp.org}</span>
                          </div>
                          <span className={`font-mono text-xs tabular-nums ${subText}`}>
                            {exp.period}
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${subText}`}>
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 4.4 Education */}
              {config.showEducation && config.education.length > 0 && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/education' : 'Education'}
                  </h2>
                  <div className="overflow-x-auto">
                    <table className={`w-full border-collapse text-sm border ${borderCol}`}>
                      <thead>
                        <tr className={`${codeBg} border-b ${borderCol}`}>
                          <th className={`px-3 py-2 text-left font-semibold border-r ${borderCol}`}>
                            Institution
                          </th>
                          <th className={`px-3 py-2 text-left font-semibold border-r ${borderCol}`}>
                            Program
                          </th>
                          <th className={`px-3 py-2 text-left font-semibold whitespace-nowrap border-r ${borderCol}`}>
                            Period
                          </th>
                          <th className="px-3 py-2 text-left font-semibold whitespace-nowrap">
                            Score
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {config.education.map((ed, idx) => (
                          <tr
                            key={ed.id}
                            className={`border-b last:border-b-0 ${borderCol} ${
                              idx % 2 === 1 ? (isSakura ? 'bg-[#0c070b]/60' : isDark ? 'bg-[#161b22]/40' : 'bg-[#f6f8fa]/60') : ''
                            }`}
                          >
                            <td className={`px-3 py-2.5 font-semibold border-r ${borderCol}`}>
                              {ed.school}
                            </td>
                            <td className={`px-3 py-2.5 border-r ${borderCol}`}>
                              {ed.degree}
                            </td>
                            <td className={`px-3 py-2.5 whitespace-nowrap font-mono text-xs tabular-nums border-r ${borderCol} ${subText}`}>
                              {ed.period}
                            </td>
                            <td className="px-3 py-2.5 whitespace-nowrap">
                              <code className={`rounded px-1.5 py-0.5 font-mono text-xs tabular-nums ${codeBg}`}>
                                {ed.score}
                              </code>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* 4.6 Certifications & Achievements */}
              {config.showCertifications && config.certifications.length > 0 && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/achievements' : 'Certifications & Achievements'}
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                    {config.certifications.map((cert, i) => (
                      <li key={i}>{cert}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 5. GitHub Activity Preview */}
              {hasAnyStatsWidget && (
                <section className="space-y-4">
                  <div className={`flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b ${borderCol}`}>
                    <h2 className="text-xl font-semibold">GitHub Activity</h2>
                    <span className={`text-[11px] font-mono ${subText}`}>
                      Layout preview · Live data loads on GitHub
                    </span>
                  </div>

                  {(config.stats.showStatsCard || config.stats.showTopLanguages) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {config.stats.showStatsCard && (
                        <div
                          className={`rounded-md ${
                            config.stats.hideBorder ? '' : `border ${borderCol}`
                          } ${cardBg} p-4`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span
                              className="text-sm font-semibold"
                              style={{ color: palette.primary }}
                            >
                              {fullName}&apos;s GitHub Stats
                            </span>
                            <Star className="h-4 w-4 opacity-50" aria-hidden="true" />
                          </div>
                          <div className="space-y-2 text-xs">
                            {[
                              ['Total Stars Earned', 'Synced from GitHub'],
                              ['Total Commits', config.stats.includePrivateCommits ? 'Public + private' : 'Public repos'],
                              ['Total PRs', 'Auto-updated'],
                              ['Contributed to', `${username} repos`],
                            ].map(([label, val]) => (
                              <div key={label} className="flex items-center justify-between">
                                <span className={subText}>{label}</span>
                                <span className="font-mono text-[11px] tabular-nums">{val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {config.stats.showTopLanguages && (
                        <div
                          className={`rounded-md ${
                            config.stats.hideBorder ? '' : `border ${borderCol}`
                          } ${cardBg} p-4`}
                        >
                          <div
                            className="text-sm font-semibold mb-3"
                            style={{ color: palette.primary }}
                          >
                            Most Used Languages
                          </div>
                          <div className="flex h-2.5 w-full overflow-hidden rounded-full mb-3">
                            {(selectedTech.slice(0, 4).length > 0
                              ? selectedTech.slice(0, 4)
                              : TECH_CATALOG.slice(0, 4)
                            ).map((t, i) => (
                              <div
                                key={t.id}
                                style={{
                                  width: `${[42, 28, 18, 12][i] ?? 20}%`,
                                  backgroundColor: `#${t.badgeColor}`,
                                }}
                              />
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                            {(selectedTech.slice(0, 4).length > 0
                              ? selectedTech.slice(0, 4)
                              : TECH_CATALOG.slice(0, 4)
                            ).map((t, i) => (
                              <div key={t.id} className="flex items-center gap-1.5 truncate">
                                <span
                                  className="h-2 w-2 rounded-full shrink-0"
                                  style={{ backgroundColor: `#${t.badgeColor}` }}
                                />
                                <span className="truncate">{t.name}</span>
                                <span className={`font-mono text-[10px] tabular-nums ${subText}`}>
                                  {[42, 28, 18, 12][i] ?? 20}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {config.stats.showStreak && (
                    <div
                      className={`rounded-md ${
                        config.stats.hideBorder ? '' : `border ${borderCol}`
                      } ${cardBg} p-4`}
                    >
                      <div className="grid grid-cols-3 divide-x divide-[#d0d7de] dark:divide-[#30363d] text-center">
                        <div className="px-2">
                          <div className="text-lg font-bold font-mono tabular-nums">Live</div>
                          <div className={`text-[11px] ${subText}`}>Total Contributions</div>
                        </div>
                        <div className="px-2">
                          <div
                            className="text-lg font-bold font-mono tabular-nums"
                            style={{ color: palette.primary }}
                          >
                            Streak
                          </div>
                          <div className={`text-[11px] ${subText}`}>Current Streak</div>
                        </div>
                        <div className="px-2">
                          <div className="text-lg font-bold font-mono tabular-nums">Auto</div>
                          <div className={`text-[11px] ${subText}`}>Longest Streak</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {config.stats.showActivityGraph && (
                    <div
                      className={`rounded-md ${
                        config.stats.hideBorder ? '' : `border ${borderCol}`
                      } ${cardBg} p-4`}
                    >
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold" style={{ color: palette.primary }}>
                          Contribution Graph · {username}
                        </span>
                        <span className={`inline-flex items-center gap-1 ${subText}`}>
                          <GitBranch className="h-3 w-3" aria-hidden="true" />
                          <span>Last 31 days</span>
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 600 90"
                        className="w-full h-auto"
                        role="img"
                        aria-label="Contribution activity graph preview"
                      >
                        <line x1="0" y1="25" x2="600" y2="25" stroke={isDark ? '#30363d' : '#d0d7de'} strokeDasharray="3 3" strokeWidth="1" />
                        <line x1="0" y1="55" x2="600" y2="55" stroke={isDark ? '#30363d' : '#d0d7de'} strokeDasharray="3 3" strokeWidth="1" />
                        <path
                          d="M0,70 Q50,55 95,62 T190,38 T285,48 T380,22 T475,35 T570,18 L600,26 L600,88 L0,88 Z"
                          fill={palette.primary}
                          fillOpacity="0.14"
                        />
                        <path
                          d="M0,70 Q50,55 95,62 T190,38 T285,48 T380,22 T475,35 T570,18 L600,26"
                          fill="none"
                          stroke={palette.primary}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}

                  {config.stats.showTrophies && (
                    <div
                      className={`rounded-md ${
                        config.stats.hideBorder ? '' : `border ${borderCol}`
                      } ${cardBg} p-4`}
                    >
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                        {['Stars', 'Commits', 'PRs', 'Issues', 'Repos', 'Followers'].map(
                          (item) => (
                            <div
                              key={item}
                              className={`flex flex-col items-center gap-1 rounded border ${borderCol} py-2.5 px-1`}
                            >
                              <Award
                                className="h-4 w-4"
                                style={{ color: palette.primary }}
                                aria-hidden="true"
                              />
                              <span className={`text-[10px] font-medium ${subText}`}>
                                {item}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* 6. Quote */}
              {config.showQuote && config.quoteText.trim() && (
                <div
                  className={`rounded-md border ${borderCol} ${cardBg} px-4 py-3 text-sm italic ${subText}`}
                >
                  &ldquo;{config.quoteText.trim()}&rdquo;
                  {config.quoteAuthor.trim() && (
                    <span className="not-italic font-medium">
                      {' '}
                      — {config.quoteAuthor.trim()}
                    </span>
                  )}
                </div>
              )}

              {/* 7. Connect */}
              {activeSocials.length > 0 && (
                <section className="space-y-3">
                  <h2
                    className={`text-xl font-semibold pb-2 border-b ${borderCol} ${
                      config.bannerStyle === 'sakura' ? 'font-mono text-base sm:text-lg' : ''
                    }`}
                  >
                    {config.bannerStyle === 'sakura' ? '~/connect' : 'Connect'}
                  </h2>
                  <div
                    className={`flex flex-wrap gap-2 ${
                      centered ? 'justify-center' : 'justify-start'
                    }`}
                  >
                    {activeSocials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={s.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                        className="inline-flex items-center rounded-sm px-3 py-1.5 text-xs font-semibold tracking-wide transition-opacity hover:opacity-90"
                        style={{ backgroundColor: s.color, color: s.text }}
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* 8. Footer */}
              {config.footerNote.trim() && (
                <footer className={`space-y-3 pt-4 ${config.useSakuraDividers ? '' : `border-t ${borderCol}`} text-center text-xs ${subText}`}>
                  {config.useSakuraDividers && (
                    <div
                      className="text-xs tracking-wide select-none"
                      style={{ color: palette.primary }}
                    >
                      ♡ · · ✿ ───── ⋆⋅☆⋅⋆ ───── ✿ · · ♡
                    </div>
                  )}
                  <div>{config.footerNote.trim()}</div>
                </footer>
              )}
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
