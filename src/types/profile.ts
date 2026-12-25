export type AppTab = 'editor' | 'templates' | 'markdown' | 'guide';

export type EditorSection =
  | 'identity'
  | 'about'
  | 'stack'
  | 'projects'
  | 'stats'
  | 'socials'
  | 'style';

export type BannerStyle = 'sakura' | 'wave' | 'terminal' | 'editorial' | 'minimal';

export type StackDisplayStyle = 'icons' | 'badges' | 'text';

export type PreviewTheme = 'dark' | 'light';

export type AccentPaletteId = 'sakura' | 'ocean' | 'forest' | 'cobalt' | 'teal' | 'amber' | 'slate';

export interface AccentPalette {
  id: AccentPaletteId;
  name: string;
  primary: string;
  secondary: string;
  darkBg: string;
  lightBg: string;
  badgeColor: string;
  statsTheme: string;
  streakTheme: string;
  gradientHex: string;
  statsBg?: string;
  statsTitle?: string;
  statsText?: string;
  statsIcon?: string;
  statsBorder?: string;
}

export interface BioBullet {
  id: string;
  label: string;
  text: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  repo: string;
  description: string;
  language: string;
  url: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  score: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
}

export interface SocialLinks {
  linkedin: string;
  twitter: string;
  website: string;
  email: string;
  youtube: string;
  discord: string;
  devto: string;
  medium: string;
  instagram: string;
  buymeacoffee: string;
  substack: string;
}

export interface StatsOptions {
  showProfileViews: boolean;
  showStatsCard: boolean;
  showTopLanguages: boolean;
  showStreak: boolean;
  showActivityGraph: boolean;
  showTrophies: boolean;
  includePrivateCommits: boolean;
  hideBorder: boolean;
}

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  skillIconId: string;
  badgeColor: string;
  textColor: string;
  shortCode: string;
}

export type TechCategory =
  | 'Languages'
  | 'Frontend'
  | 'Backend'
  | 'Data & Cloud'
  | 'Tools';

export interface ProfileConfig {
  username: string;
  displayName: string;
  greeting: string;
  subtitle: string;
  location: string;
  currentRole: string;
  company: string;
  pronouns: string;
  availability: string;
  typingLines: string[];
  enableTyping: boolean;
  bioBullets: BioBullet[];
  showTerminalWhoami: boolean;
  selectedTech: string[];
  stackStyle: StackDisplayStyle;
  projects: ProjectItem[];
  showProjects: boolean;
  education: EducationItem[];
  showEducation: boolean;
  experience: ExperienceItem[];
  showExperience: boolean;
  certifications: string[];
  showCertifications: boolean;
  socials: SocialLinks;
  stats: StatsOptions;
  bannerStyle: BannerStyle;
  paletteId: AccentPaletteId;
  bannerImageUrl: string;
  showAsciiBox: boolean;
  asciiJapanese: string;
  useSakuraDividers: boolean;
  showQuote: boolean;
  quoteText: string;
  quoteAuthor: string;
  footerNote: string;
  alignHeaderCenter: boolean;
}

export interface TemplatePreset {
  id: string;
  name: string;
  audience: string;
  description: string;
  highlights: string[];
  config: Partial<ProfileConfig>;
}
