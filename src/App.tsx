import { useEffect, useMemo, useState } from 'react';
import { EditorSidebar } from './components/EditorSidebar';
import { Header, MobileNavBar } from './components/Header';
import { MarkdownView } from './components/MarkdownView';
import { ProfilePreview } from './components/ProfilePreview';
import { PublishGuideView } from './components/PublishGuideView';
import { TemplatesView } from './components/TemplatesView';
import { DEFAULT_PROFILE } from './data/presets';
import {
  AppTab,
  EditorSection,
  PreviewTheme,
  ProfileConfig,
  TemplatePreset,
} from './types/profile';
import { generateReadmeMarkdown } from './utils/generateMarkdown';

const STORAGE_KEY = 'markfolio_profile_v10';
const THEME_KEY = 'markfolio_theme_v1';

function loadInitialProfile(): ProfileConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileConfig>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      socials: {
        ...DEFAULT_PROFILE.socials,
        ...(parsed.socials ?? {}),
      },
      stats: {
        ...DEFAULT_PROFILE.stats,
        ...(parsed.stats ?? {}),
      },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadInitialTheme(): PreviewTheme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('editor');
  const [activeSection, setActiveSection] = useState<EditorSection>('identity');
  const [config, setConfig] = useState<ProfileConfig>(loadInitialProfile);
  const [theme, setTheme] = useState<PreviewTheme>(loadInitialTheme);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  const markdown = useMemo(() => generateReadmeMarkdown(config), [config]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast('README.md copied to clipboard');
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Downloaded README.md');
  };

  const handleReset = () => {
    setConfig(DEFAULT_PROFILE);
    showToast('Reset to default profile');
  };

  const handleApplyTemplate = (preset: TemplatePreset) => {
    setConfig((prev) => ({
      ...prev,
      ...preset.config,
      stats: {
        ...prev.stats,
        ...(preset.config.stats ?? {}),
      },
    }));
    setActiveTab('editor');
    showToast(`Applied ${preset.name} template`);
  };

  return (
    <div className="flex min-h-screen lg:h-screen flex-col lg:overflow-hidden bg-[#f6f8fa] text-[#1f2328] dark:bg-[#0d1117] dark:text-[#e6edf3]">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onDownload={handleDownload}
      />
      <MobileNavBar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'editor' && (
        <div className="flex flex-1 flex-col lg:flex-row min-h-0">
          <EditorSidebar
            config={config}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            onChange={setConfig}
            onReset={handleReset}
          />
          <ProfilePreview
            config={config}
            markdown={markdown}
            previewTheme={theme}
            onToggleTheme={() =>
              setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
            }
            onCopy={handleCopy}
            copied={copied}
          />
        </div>
      )}

      {activeTab === 'templates' && (
        <TemplatesView config={config} onApplyTemplate={handleApplyTemplate} />
      )}

      {activeTab === 'markdown' && (
        <MarkdownView
          username={config.username}
          markdown={markdown}
          onCopy={handleCopy}
          copied={copied}
          onDownload={handleDownload}
        />
      )}

      {activeTab === 'guide' && (
        <PublishGuideView
          username={config.username}
          onDownload={handleDownload}
          onCopyMarkdown={handleCopy}
          copiedMarkdown={copied}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-md border border-[#30363d] bg-[#161b22] px-4 py-2.5 text-xs font-medium text-white shadow-lg dark:border-[#d0d7de]/30"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
