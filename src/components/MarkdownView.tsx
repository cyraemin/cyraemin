import { useState } from 'react';
import { Check, Copy, Download, WrapText } from 'lucide-react';
import { getMarkdownStats } from '../utils/generateMarkdown';

interface MarkdownViewProps {
  username: string;
  markdown: string;
  onCopy: () => void;
  copied: boolean;
  onDownload: () => void;
}

export function MarkdownView({
  username,
  markdown,
  onCopy,
  copied,
  onDownload,
}: MarkdownViewProps) {
  const [wrap, setWrap] = useState(true);
  const stats = getMarkdownStats(markdown);
  const lines = markdown.split('\n');
  const cleanUser = username.trim().replace(/^@/, '') || 'your-username';

  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f8fa] px-4 py-8 sm:px-8 dark:bg-[#010409] studio-scroll">
      <div className="mx-auto max-w-[1040px] space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
              Generated README.md
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#656d76] dark:text-[#8b949e] font-mono tabular-nums">
              <span>{cleanUser}/{cleanUser}</span>
              <span aria-hidden="true">·</span>
              <span>{stats.lines} lines</span>
              <span aria-hidden="true">·</span>
              <span>{stats.sections} sections</span>
              <span aria-hidden="true">·</span>
              <span>{stats.characters.toLocaleString()} characters</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWrap((w) => !w)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                wrap
                  ? 'border-[#2f81f7] bg-[#ddf4ff]/60 text-[#0969da] dark:border-[#388bfd] dark:bg-[#1f6feb]/15 dark:text-[#79c0ff]'
                  : 'border-[#d0d7de] bg-white text-[#1f2328] hover:bg-[#f6f8fa] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3]'
              }`}
            >
              <WrapText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Wrap lines</span>
            </button>

            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-white px-3 py-2 text-xs font-medium text-[#1f2328] hover:bg-[#f6f8fa] whitespace-nowrap transition-colors cursor-pointer dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:bg-[#21262d]"
            >
              {copied ? (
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
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1f883d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1a7f37] whitespace-nowrap transition-colors cursor-pointer dark:bg-[#238636] dark:hover:bg-[#2ea043]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-[#d0d7de] bg-white overflow-hidden dark:border-[#30363d] dark:bg-[#0d1117]">
          <div className="flex items-center justify-between border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-xs font-mono text-[#656d76] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e]">
            <span>README.md</span>
            <span>GitHub Flavored Markdown</span>
          </div>

          <div className="overflow-x-auto studio-scroll">
            <table className="w-full border-collapse font-mono text-xs leading-relaxed">
              <tbody>
                {lines.map((line, i) => (
                  <tr
                    key={i}
                    className="hover:bg-[#f6f8fa] dark:hover:bg-[#161b22]/70"
                  >
                    <td className="w-12 select-none border-r border-[#d0d7de]/70 px-3 py-0.5 text-right align-top text-[#656d76]/70 tabular-nums dark:border-[#30363d]/70 dark:text-[#8b949e]/60">
                      {i + 1}
                    </td>
                    <td
                      className={`px-4 py-0.5 text-[#1f2328] dark:text-[#e6edf3] ${
                        wrap ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
                      }`}
                    >
                      {line || ' '}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
