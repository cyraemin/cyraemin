import { Download } from 'lucide-react';
import { AppTab } from '../types/profile';

interface HeaderProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onDownload: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'editor', label: 'Editor' },
  { id: 'templates', label: 'Templates' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'guide', label: 'Publish Guide' },
];

export function Header({ activeTab, onTabChange, onDownload }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[#d0d7de] bg-white/95 backdrop-blur-sm dark:border-[#30363d] dark:bg-[#0d1117]/95">
      <div className="mx-auto flex h-full w-full items-center justify-between gap-8 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onTabChange('editor')}
          className="font-display text-lg font-bold tracking-tight text-[#1f2328] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] rounded-sm dark:text-[#e6edf3]"
        >
          Markfolio
        </button>

        <nav
          aria-label="Workspace sections"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] rounded-sm ${
                  active
                    ? 'text-[#1f2328] dark:text-[#e6edf3]'
                    : 'text-[#656d76] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-[#e6edf3]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#2f81f7]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onDownload}
          className="inline-flex items-center gap-2 rounded-md bg-[#1f883d] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1a7f37] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f81f7] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-[#238636] dark:hover:bg-[#2ea043] dark:focus-visible:ring-offset-[#0d1117]"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Download README.md</span>
        </button>
      </div>
    </header>
  );
}

export function MobileNavBar({
  activeTab,
  onTabChange,
}: {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}) {
  return (
    <nav
      aria-label="Mobile workspace sections"
      className="flex md:hidden items-center gap-1 overflow-x-auto border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 dark:border-[#30363d] dark:bg-[#161b22]"
    >
      {NAV_ITEMS.map((item) => {
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              active
                ? 'bg-white text-[#1f2328] shadow-xs dark:bg-[#0d1117] dark:text-[#e6edf3]'
                : 'text-[#656d76] dark:text-[#8b949e]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
