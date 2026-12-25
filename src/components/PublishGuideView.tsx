import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';

interface PublishGuideViewProps {
  username: string;
  onDownload: () => void;
  onCopyMarkdown: () => void;
  copiedMarkdown: boolean;
}

export function PublishGuideView({
  username,
  onDownload,
  onCopyMarkdown,
  copiedMarkdown,
}: PublishGuideViewProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const cleanUser = username.trim().replace(/^@/, '') || 'your-username';

  const gitCommands = [
    `git clone https://github.com/${cleanUser}/${cleanUser}.git`,
    `cd ${cleanUser}`,
    `# Move your downloaded README.md into this folder`,
    `git add README.md`,
    `git commit -m "Add profile README"`,
    `git push origin main`,
  ].join('\n');

  const copyCommands = async () => {
    try {
      await navigator.clipboard.writeText(gitCommands);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const steps = [
    {
      num: '01',
      title: 'Create a special repository with your exact username',
      body: `On GitHub, create a new Public repository named exactly ${cleanUser} so its full path is ${cleanUser}/${cleanUser}. GitHub recognizes this matching name and unlocks a banner saying this is a special repository.`,
    },
    {
      num: '02',
      title: 'Initialize it with a README file',
      body: 'Make sure the repository is set to Public (private profile READMEs do not show on your public profile) and check the box to add a README file.',
    },
    {
      num: '03',
      title: 'Paste or upload your generated README.md',
      body: 'Click the pencil icon on the repository README.md, replace everything with your copied Markdown (or upload the downloaded README.md file), and commit the changes.',
    },
    {
      num: '04',
      title: 'Open your GitHub profile to see it live',
      body: `Visit github.com/${cleanUser}. Your custom banner, typing intro, tech stack, featured projects, and live stats appear right at the top of your account.`,
    },
  ];

  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f8fa] px-4 py-8 sm:px-8 dark:bg-[#010409] studio-scroll">
      <div className="mx-auto max-w-[820px] space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3] text-balance">
            How to put this on your GitHub profile
          </h1>
          <p className="text-sm sm:text-[15px] text-[#656d76] dark:text-[#8b949e] leading-relaxed">
            When you create a public repository with the exact same name as your GitHub username, its <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#eaeef2] dark:bg-[#21262d]">README.md</code> automatically appears right on your profile page.
          </p>
        </div>

        {/* Highlighted repo path box */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#d0d7de] bg-white p-5 dark:border-[#30363d] dark:bg-[#161b22]">
          <div>
            <div className="text-xs text-[#656d76] dark:text-[#8b949e]">
              Your special repository name
            </div>
            <div className="mt-1 font-mono text-lg font-semibold text-[#0969da] dark:text-[#58a6ff]">
              {cleanUser}/{cleanUser}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-white px-3 py-2 text-xs font-medium text-[#1f2328] hover:bg-[#f6f8fa] cursor-pointer dark:border-[#30363d] dark:bg-[#0d1117] dark:text-[#e6edf3] dark:hover:bg-[#21262d]"
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1a7f37] dark:text-[#3fb950]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1f883d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1a7f37] cursor-pointer dark:bg-[#238636] dark:hover:bg-[#2ea043]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download README.md</span>
            </button>
          </div>
        </div>

        {/* Numbered Steps */}
        <ol className="divide-y divide-[#d0d7de] rounded-lg border border-[#d0d7de] bg-white dark:divide-[#30363d] dark:border-[#30363d] dark:bg-[#161b22]">
          {steps.map((step) => (
            <li key={step.num} className="flex gap-4 p-5 sm:p-6">
              <span className="font-mono text-sm font-semibold text-[#0969da] dark:text-[#58a6ff] tabular-nums shrink-0 mt-0.5">
                {step.num}
              </span>
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {step.title}
                </h2>
                <p className="text-sm text-[#656d76] dark:text-[#8b949e] leading-relaxed">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Optional CLI Snippet */}
        <div className="rounded-lg border border-[#d0d7de] bg-white overflow-hidden dark:border-[#30363d] dark:bg-[#0d1117]">
          <div className="flex items-center justify-between border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 dark:border-[#30363d] dark:bg-[#161b22]">
            <span className="text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
              Optional: Push with Git from your terminal
            </span>
            <button
              type="button"
              onClick={copyCommands}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0969da] hover:underline cursor-pointer dark:text-[#58a6ff]"
            >
              {copiedCmd ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy commands</span>
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#1f2328] dark:text-[#e6edf3] studio-scroll">
            <code>{gitCommands}</code>
          </pre>
        </div>

        {/* Helpful Tip */}
        <div className="space-y-1.5 text-xs text-[#656d76] dark:text-[#8b949e] leading-relaxed">
          <p>
            Artwork tip: Drag and drop your anime/aesthetic banner image right into your <code className="font-mono">{cleanUser}/{cleanUser}</code> repo and name it <code className="font-mono">artwork.jpg</code> — your README automatically displays it inside the centered showcase frame.
          </p>
          <p>
            Once committed, external widgets (typing intro, profile views, pastel stats card, and streak counter) automatically update live whenever someone opens <code className="font-mono">github.com/{cleanUser}</code>.
          </p>
        </div>
      </div>
    </main>
  );
}
