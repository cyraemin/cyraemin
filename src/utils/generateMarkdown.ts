import { getPaletteById, TECH_CATALOG } from '../data/presets';
import { ProfileConfig, TechItem } from '../types/profile';

function cleanHandle(raw: string): string {
  return raw.trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\//i, '').replace(/\/+$/, '');
}

function safeUsername(username: string): string {
  const cleaned = cleanHandle(username);
  return cleaned || 'cyraemin';
}

const SAKURA_DIVIDER = '♡ · · ✿ ───── ⋆⋅☆⋅⋆ ───── ✿ · · ♡';

function buildAsciiBunnyBox(caption: string, japanese: string): string {
  const top = '╭─── ⋅ ♡ ⋅ ─── ⋆ ✿ ⋆ ─── ⋅ ♡ ⋅ ───╮';
  const bot = '╰─── ⋅ ♡ ⋅ ─── ⋆ ✿ ⋆ ─── ⋅ ♡ ⋅ ───╯';
  const jpLine = japanese.trim() ? `        ${japanese.trim()}\n\n` : '';
  const safeCaption = caption.trim() || 'Underneath the moonlit sky, beneath a blanket of stars.';
  return [
    top,
    `${jpLine}  ${safeCaption}`,
    '',
    '        (\\__/)         (\\__/)',
    '        ( •.• )       ( •.• )',
    '        (づ ♡           ♡ c)',
    bot,
  ].join('\n');
}

function encodeTypingLines(lines: string[]): string {
  const valid = lines.map((l) => l.trim()).filter(Boolean);
  if (valid.length === 0) return 'Building+useful+things+for+the+web';
  return valid
    .map((line) => encodeURIComponent(line).replace(/%20/g, '+'))
    .join(';');
}

function escapeBadgePart(str: string): string {
  return encodeURIComponent(str.replace(/-/g, '--').replace(/_/g, '__'));
}

function buildTechBadge(item: TechItem): string {
  const label = escapeBadgePart(item.name);
  const logo = encodeURIComponent(item.skillIconId === 'ts' ? 'typescript' : item.skillIconId === 'js' ? 'javascript' : item.skillIconId === 'py' ? 'python' : item.skillIconId === 'html' ? 'html5' : item.skillIconId === 'postgres' ? 'postgresql' : item.skillIconId === 'nodejs' ? 'nodedotjs' : item.skillIconId === 'nextjs' ? 'nextdotjs' : item.skillIconId === 'tailwind' ? 'tailwindcss' : item.skillIconId === 'vue' ? 'vuedotjs' : item.skillIconId === 'cs' ? 'csharp' : item.skillIconId === 'cpp' ? 'cplusplus' : item.skillIconId === 'sklearn' ? 'scikitlearn' : item.skillIconId === 'aws' ? 'amazonwebservices' : item.skillIconId === 'gcp' ? 'googlecloud' : item.skillIconId === 'vscode' ? 'visualstudiocode' : item.skillIconId === 'githubactions' ? 'githubactions' : item.skillIconId);
  return `<img src="https://img.shields.io/badge/${label}-${item.badgeColor}?style=for-the-badge&logo=${logo}&logoColor=${item.textColor}" alt="${item.name}" />`;
}

function buildSocialBadges(config: ProfileConfig, badgeColor: string): string[] {
  const s = config.socials;
  const items: string[] = [];
  const ghUser = safeUsername(config.username);

  items.push(
    `<a href="https://github.com/${ghUser}"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>`
  );

  if (s.linkedin.trim()) {
    const handle = cleanHandle(s.linkedin).replace(/^in\//, '');
    items.push(
      `<a href="https://www.linkedin.com/in/${handle}/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>`
    );
  }
  if (s.twitter.trim()) {
    const handle = cleanHandle(s.twitter);
    items.push(
      `<a href="https://x.com/${handle}"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" alt="X" /></a>`
    );
  }
  if (s.website.trim()) {
    const href = s.website.startsWith('http') ? s.website.trim() : `https://${s.website.trim()}`;
    const isPoetrySite = /cyra-emin|canva/i.test(href);
    const label = isPoetrySite ? 'Poetry' : 'Portfolio';
    items.push(
      `<a href="${href}"><img src="https://img.shields.io/badge/${label}-${badgeColor}?style=for-the-badge&logo=${isPoetrySite ? 'feather' : 'googlechrome'}&logoColor=white" alt="${label}" /></a>`
    );
  }
  if (s.email.trim()) {
    items.push(
      `<a href="mailto:${s.email.trim()}"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>`
    );
  }
  if (s.youtube.trim()) {
    const handle = cleanHandle(s.youtube);
    items.push(
      `<a href="https://youtube.com/@${handle}"><img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube" /></a>`
    );
  }
  if (s.discord.trim()) {
    items.push(
      `<img src="https://img.shields.io/badge/Discord-${encodeURIComponent(s.discord.trim())}-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord" />`
    );
  }
  if (s.devto.trim()) {
    const handle = cleanHandle(s.devto);
    items.push(
      `<a href="https://dev.to/${handle}"><img src="https://img.shields.io/badge/Dev.to-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white" alt="Dev.to" /></a>`
    );
  }
  if (s.medium.trim()) {
    const handle = cleanHandle(s.medium);
    items.push(
      `<a href="https://medium.com/@${handle}"><img src="https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white" alt="Medium" /></a>`
    );
  }
  if (s.instagram.trim()) {
    const handle = cleanHandle(s.instagram);
    items.push(
      `<a href="https://instagram.com/${handle}"><img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>`
    );
  }
  if (s.substack.trim()) {
    const handle = cleanHandle(s.substack).replace(/^@/, '');
    items.push(
      `<a href="https://substack.com/@${handle}"><img src="https://img.shields.io/badge/Substack-FF6719?style=for-the-badge&logo=substack&logoColor=white" alt="Substack" /></a>`
    );
  }
  if (s.buymeacoffee.trim()) {
    const handle = cleanHandle(s.buymeacoffee);
    items.push(
      `<a href="https://buymeacoffee.com/${handle}"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee" /></a>`
    );
  }

  return items;
}

export function generateReadmeMarkdown(config: ProfileConfig): string {
  const palette = getPaletteById(config.paletteId);
  const username = safeUsername(config.username);
  const fullName = config.displayName.trim() || username;
  const headingText = config.greeting.trim()
    ? `${config.greeting.trim()} ${fullName}`
    : fullName;
  const centered = config.alignHeaderCenter;
  const blocks: string[] = [];

  // 1. Header Banner
  if (config.bannerStyle === 'sakura') {
    const parts: string[] = [];
    if (config.bannerImageUrl.trim()) {
      parts.push(
        `<!-- Upload your pixel-noir artwork into ${username}/${username} as artwork.jpg -->\n<div align="${centered ? 'center' : 'left'}">\n  <img src="./artwork.jpg" width="620" alt="${fullName}" />\n</div>`
      );
    }
    parts.push(
      centered
        ? `<h1 align="center">${fullName}</h1>`
        : `# ${fullName}`
    );
    blocks.push(parts.join('\n\n'));
  } else if (config.bannerStyle === 'wave') {
    const bannerTitle = encodeURIComponent(fullName);
    const bannerSub = encodeURIComponent(config.currentRole || 'Developer');
    const url = `https://capsule-render.vercel.app/api?type=waving&color=0:${palette.gradientHex.split(',')[0]},55:${palette.gradientHex.split(',')[1]},100:${palette.gradientHex.split(',')[2]}&height=210&section=header&text=${bannerTitle}&fontSize=44&fontColor=ffffff&fontAlignY=40&desc=${bannerSub}&descAlignY=62&descSize=18&animation=fadeIn`;
    blocks.push(
      `<div align="${centered ? 'center' : 'left'}">\n  <img src="${url}" width="100%" alt="${fullName} banner" />\n</div>`
    );
  } else if (config.bannerStyle === 'terminal') {
    const lines = [
      `$ whoami`,
      `${fullName} (${username})`,
      config.currentRole ? `$ role\n${config.currentRole}${config.company ? ` @ ${config.company}` : ''}` : '',
      config.location ? `$ location\n${config.location}` : '',
      config.availability ? `$ status\n${config.availability}` : '',
    ].filter(Boolean);
    blocks.push(`\`\`\`bash\n${lines.join('\n\n')}\n\`\`\``);
  } else if (config.bannerStyle === 'editorial') {
    if (centered) {
      blocks.push(
        `<div align="center">\n\n# ${headingText}\n\n${config.subtitle ? `### ${config.subtitle}` : ''}\n\n</div>`
      );
    } else {
      blocks.push(`# ${headingText}${config.subtitle ? `\n\n### ${config.subtitle}` : ''}`);
    }
  } else {
    blocks.push(
      centered
        ? `<h1 align="center">${headingText}</h1>`
        : `# ${headingText}`
    );
  }

  // 2. Typing SVG & Subtitle
  const introParts: string[] = [];
  if (config.enableTyping && config.typingLines.some((l) => l.trim())) {
    const validLines = config.typingLines.map((l) => l.trim()).filter(Boolean);
    const maxLen = Math.max(...validLines.map((l) => l.length), 24);
    const svgWidth = Math.max(860, Math.min(1100, maxLen * 15 + 120));
    const encodedLines = encodeTypingLines(validLines);
    const colorHex = palette.primary.replace('#', '');
    const typingUrl = `https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=17&duration=3200&pause=1000&color=${colorHex}&center=${centered ? 'true' : 'false'}&vCenter=true&width=${svgWidth}&lines=${encodedLines}`;
    introParts.push(
      `<a href="https://github.com/${username}">\n  <img src="${typingUrl}" alt="Typing intro" />\n</a>`
    );
  }

  if (config.subtitle.trim() && config.bannerStyle !== 'editorial') {
    introParts.push(config.subtitle.trim());
  }

  const metaBits = [
    config.currentRole.trim()
      ? `${config.currentRole.trim()}${config.company.trim() ? ` at ${config.company.trim()}` : ''}`
      : '',
    config.location.trim(),
    config.pronouns.trim(),
  ].filter(Boolean);

  if (metaBits.length > 0 && config.bannerStyle !== 'terminal') {
    introParts.push(`<sub>${metaBits.join(' · ')}</sub>`);
  }

  if (config.stats.showProfileViews) {
    introParts.push(
      `<img src="https://komarev.com/ghpvc/?username=${username}&label=Profile%20views&color=${palette.badgeColor}&style=flat-square" alt="Profile views" />`
    );
  }

  if (introParts.length > 0) {
    blocks.push(
      centered
        ? `<div align="center">\n\n${introParts.join('\n\n')}\n\n</div>`
        : introParts.join('\n\n')
    );
  }

  // 3. Optional availability line
  if (config.availability.trim() && config.bannerStyle !== 'terminal') {
    const availLine = `> **Status:** ${config.availability.trim()}`;
    blocks.push(availLine);
  }

  // 3.5 Sakura Divider & ASCII Bunny Box
  if (config.useSakuraDividers) {
    blocks.push(`<p align="center">${SAKURA_DIVIDER}</p>`);
  }

  if (config.showAsciiBox) {
    const box = buildAsciiBunnyBox(
      config.quoteText || config.subtitle,
      config.asciiJapanese
    );
    blocks.push(`\`\`\`text\n${box}\n\`\`\``);
  }

  // 3.6 Poetic talking folders for pixel-noir vibe
  if (config.bannerStyle === 'sakura') {
    blocks.push(
      [
        '```text',
        `~/${username}/`,
        '├── dreams/      → visuals in my head waiting to become code',
        '├── poetry/      → soft verses woven into what I build',
        '├── projects/    → Velora, PAUSE & Movie Recommendation System',
        '└── learning/    → exploring Deep Learning & practicing DSA',
        '```',
      ].join('\n')
    );
  }

  // 4. About Me section
  const activeBullets = config.bioBullets.filter((b) => b.label.trim() || b.text.trim());
  if (activeBullets.length > 0 || (config.showTerminalWhoami && config.bannerStyle !== 'terminal')) {
    const aboutLines: string[] = [
      config.bannerStyle === 'sakura' ? '## `~/about`' : '## About Me',
    ];
    if (config.showTerminalWhoami && config.bannerStyle !== 'terminal') {
      const jsonObj = {
        name: fullName,
        username,
        role: config.currentRole || 'Developer',
        location: config.location || 'Earth',
        focus: config.selectedTech.slice(0, 4).map((id) => TECH_CATALOG.find((t) => t.id === id)?.name ?? id),
      };
      aboutLines.push(`\n\`\`\`json\n${JSON.stringify(jsonObj, null, 2)}\n\`\`\``);
    }
    if (activeBullets.length > 0) {
      aboutLines.push(
        '',
        ...activeBullets.map((b) =>
          b.label.trim() ? `- **${b.label.trim()}:** ${b.text.trim()}` : `- ${b.text.trim()}`
        )
      );
    }
    blocks.push(aboutLines.join('\n'));
  }

  // 5. Tech Stack
  const selectedItems = config.selectedTech
    .map((id) => TECH_CATALOG.find((t) => t.id === id))
    .filter((item): item is TechItem => Boolean(item));

  if (selectedItems.length > 0) {
    const sectionLines = [
      config.bannerStyle === 'sakura' ? '## `~/tech-stack`' : '## Tech Stack',
      '',
    ];
    if (config.stackStyle === 'icons') {
      const ids = selectedItems.map((i) => i.skillIconId).join(',');
      sectionLines.push(
        `<p align="${centered ? 'center' : 'left'}">\n  <a href="https://skillicons.dev">\n    <img src="https://skillicons.dev/icons?i=${ids}&perline=8" alt="Tech stack icons" />\n  </a>\n</p>`
      );
    } else if (config.stackStyle === 'badges') {
      sectionLines.push(
        `<p align="${centered ? 'center' : 'left'}">\n  ${selectedItems.map(buildTechBadge).join('\n  ')}\n</p>`
      );
    } else {
      const grouped = new Map<string, string[]>();
      selectedItems.forEach((item) => {
        const list = grouped.get(item.category) ?? [];
        list.push(item.name);
        grouped.set(item.category, list);
      });
      grouped.forEach((names, category) => {
        sectionLines.push(`- **${category}:** ${names.join(' · ')}`);
      });
    }
    blocks.push(sectionLines.join('\n'));
  }

  // 6. Featured Projects
  const validProjects = config.projects.filter((p) => p.name.trim());
  if (config.showProjects && validProjects.length > 0) {
    const rows: string[] = [
      config.bannerStyle === 'sakura' ? '## `~/projects`' : '## Featured Projects',
      '',
      '| Project | Description | Stack | Links |',
      '| --- | --- | --- | --- |',
      ...validProjects.map((p) => {
        const href = p.url.trim()
          ? p.url.trim()
          : `https://github.com/${p.repo.trim() || `${username}/${p.name.toLowerCase().replace(/\s+/g, '-')}`}`;
        const desc = (p.description.trim() || 'Open-source project on GitHub.').replace(/\|/g, '\\|');
        const lang = p.language.trim() || 'Code';
        const linkParts = [
          p.liveUrl?.trim() ? `[Live App](${p.liveUrl.trim()})` : '',
          `[GitHub](${href})`,
        ].filter(Boolean);
        return `| **${p.name.trim()}** | ${desc} | \`${lang}\` | ${linkParts.join(' · ')} |`;
      }),
    ];
    blocks.push(rows.join('\n'));
  }

  // 6.2 Experience & Leadership
  if (config.showExperience && config.experience.length > 0) {
    const expLines = [
      config.bannerStyle === 'sakura' ? '## `~/experience`' : '## Experience & Leadership',
      '',
      ...config.experience.flatMap((exp) => [
        `- **${exp.role}** · *${exp.org}* (${exp.period})`,
        `  ${exp.summary}`,
      ]),
    ];
    blocks.push(expLines.join('\n'));
  }

  // 6.4 Education
  if (config.showEducation && config.education.length > 0) {
    const eduRows = [
      config.bannerStyle === 'sakura' ? '## `~/education`' : '## Education',
      '',
      '| Institution | Program | Period | Score |',
      '| --- | --- | --- | --- |',
      ...config.education.map(
        (ed) => `| **${ed.school}** | ${ed.degree} | ${ed.period} | \`${ed.score}\` |`
      ),
    ];
    blocks.push(eduRows.join('\n'));
  }

  // 6.6 Certifications & Achievements
  if (config.showCertifications && config.certifications.length > 0) {
    const certLines = [
      config.bannerStyle === 'sakura' ? '## `~/achievements`' : '## Certifications & Achievements',
      '',
      ...config.certifications.map((cert) => `- ${cert}`),
    ];
    blocks.push(certLines.join('\n'));
  }

  // 7. GitHub Stats & Activity
  const statLines: string[] = [];
  const privateParam = config.stats.includePrivateCommits ? '&count_private=true' : '';
  const borderParam = config.stats.hideBorder ? '&hide_border=true' : '';
  const customStatsColors = palette.statsBg
    ? `&bg_color=${palette.statsBg}&title_color=${palette.statsTitle}&text_color=${palette.statsText}&icon_color=${palette.statsIcon}${
        config.stats.hideBorder ? '' : `&border_color=${palette.statsBorder}`
      }`
    : '';
  const customStreakColors = palette.statsBg
    ? `&background=${palette.statsBg}&ring=${palette.statsIcon}&fire=${palette.statsTitle}&currStreakLabel=${palette.statsTitle}&sideLabels=${palette.statsText}&dates=${palette.statsText}&currStreakNum=${palette.statsText}&sideNums=${palette.statsText}${
        config.stats.hideBorder ? '' : `&border=${palette.statsBorder}`
      }`
    : '';

  if (config.stats.showStatsCard || config.stats.showTopLanguages) {
    const imgs: string[] = [];
    if (config.stats.showStatsCard) {
      imgs.push(
        `  <img height="170" src="https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${palette.statsTheme}${customStatsColors}${privateParam}${borderParam}" alt="${username} GitHub stats" />`
      );
    }
    if (config.stats.showTopLanguages) {
      imgs.push(
        `  <img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${palette.statsTheme}${customStatsColors}${borderParam}" alt="${username} top languages" />`
      );
    }
    statLines.push(`<p align="center">\n${imgs.join('\n')}\n</p>`);
  }

  if (config.stats.showStreak) {
    statLines.push(
      `<p align="center">\n  <img src="https://streak-stats.demolab.com/?user=${username}&theme=${palette.streakTheme}${customStreakColors}${borderParam}" alt="${username} GitHub streak" />\n</p>`
    );
  }

  if (config.stats.showActivityGraph) {
    const graphAccent = palette.primary.replace('#', '');
    statLines.push(
      `<p align="center">\n  <img src="https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=github-compact&line=${graphAccent}&point=${graphAccent}${config.stats.hideBorder ? '&hide_border=true' : ''}" width="100%" alt="${username} contribution graph" />\n</p>`
    );
  }

  if (config.stats.showTrophies) {
    statLines.push(
      `<p align="center">\n  <img src="https://github-profile-trophy.vercel.app/?username=${username}&theme=onedark&no-frame=${config.stats.hideBorder ? 'true' : 'false'}&margin-w=12&column=6" alt="${username} GitHub trophies" />\n</p>`
    );
  }

  if (statLines.length > 0) {
    blocks.push(`## GitHub Activity\n\n${statLines.join('\n\n')}`);
  }

  // 8. Quote
  if (config.showQuote && config.quoteText.trim()) {
    const author = config.quoteAuthor.trim() ? ` — *${config.quoteAuthor.trim()}*` : '';
    blocks.push(`> "${config.quoteText.trim()}"${author}`);
  }

  // 9. Connect / Socials
  const socialBadges = buildSocialBadges(config, palette.badgeColor);
  if (socialBadges.length > 0) {
    blocks.push(
      `## Connect\n\n<p align="${centered ? 'center' : 'left'}">\n  ${socialBadges.join('\n  ')}\n</p>`
    );
  }

  // 10. Footer
  if (config.footerNote.trim()) {
    const footerDivider = config.useSakuraDividers ? SAKURA_DIVIDER : '---';
    blocks.push(
      config.useSakuraDividers
        ? `<p align="center">${footerDivider}</p>\n\n<p align="center"><sub>${config.footerNote.trim()}</sub></p>`
        : `---\n\n<p align="center"><sub>${config.footerNote.trim()}</sub></p>`
    );
  }

  return `${blocks.join('\n\n')}\n`;
}

export function getMarkdownStats(markdown: string): {
  lines: number;
  characters: number;
  sections: number;
} {
  const lines = markdown ? markdown.split('\n').length : 0;
  const characters = markdown.length;
  const sections = (markdown.match(/^##\s+/gm) ?? []).length;
  return { lines, characters, sections };
}
