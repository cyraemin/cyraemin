import { ArrowRight } from 'lucide-react';
import { getPaletteById, TEMPLATE_PRESETS } from '../data/presets';
import { ProfileConfig, TemplatePreset } from '../types/profile';

interface TemplatesViewProps {
  onApplyTemplate: (preset: TemplatePreset) => void;
  config: ProfileConfig;
}

function TemplateThumbnail({ preset }: { preset: TemplatePreset }) {
  const palette = getPaletteById(preset.config.paletteId ?? 'ocean');
  const style = preset.config.bannerStyle ?? 'wave';

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-t-lg border-b border-[#d0d7de] bg-[#09070a] p-4 dark:border-[#30363d]">
      {style === 'sakura' && (
        <div className="relative h-16 w-full overflow-hidden rounded-sm border border-[#2e1929] bg-[#050406]">
          <img
            src={preset.config.bannerImageUrl || '/src/assets/images/cyraemin_connect_banner_1798214740519.jpg'}
            alt="Pixel Noir template artwork"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050406]/70 via-transparent to-transparent" />
          <div className="absolute bottom-1 left-2 text-[9px] font-mono text-[#ffb7d5]">
            ♡ ~/pixel-noir
          </div>
        </div>
      )}

      {style === 'wave' && (
        <div
          className="h-14 w-full rounded-sm flex items-center justify-center"
          style={{
            background: `linear-gradient(125deg, #0d1117 0%, ${palette.darkBg} 50%, ${palette.secondary} 100%)`,
          }}
        >
          <div className="text-center">
            <div className="h-2.5 w-24 mx-auto rounded-xs bg-white/90" />
            <div className="h-1.5 w-16 mx-auto mt-1.5 rounded-xs bg-white/50" />
          </div>
        </div>
      )}

      {style === 'terminal' && (
        <div className="h-14 w-full rounded-sm border border-[#30363d] bg-[#161b22] p-2.5 font-mono text-[9px] leading-snug text-[#8b949e]">
          <div style={{ color: palette.primary }}>$ whoami</div>
          <div className="text-[#e6edf3]">developer · minimalist</div>
          <div className="mt-1" style={{ color: palette.primary }}>
            $ status: building
          </div>
        </div>
      )}

      {style === 'editorial' && (
        <div className="h-14 w-full flex flex-col justify-end pb-2 border-b border-[#30363d]">
          <div className="h-3.5 w-36 rounded-xs bg-[#e6edf3]" />
          <div className="h-1.5 w-48 mt-2 rounded-xs bg-[#8b949e]/60" />
        </div>
      )}

      {style === 'minimal' && (
        <div className="h-14 w-full flex flex-col justify-center">
          <div className="h-3 w-28 rounded-xs bg-[#e6edf3]" />
          <div className="h-1.5 w-40 mt-2 rounded-xs" style={{ backgroundColor: palette.primary }} />
        </div>
      )}

      {/* Mini body wireframe */}
      <div className="mt-3 space-y-2">
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="h-4 w-4 rounded-xs"
              style={{
                backgroundColor: n === 1 ? palette.primary : '#21262d',
                opacity: n === 1 ? 0.9 : 1,
              }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-8 rounded-xs border border-[#30363d] bg-[#161b22]" />
          <div className="h-8 rounded-xs border border-[#30363d] bg-[#161b22]" />
        </div>
      </div>
    </div>
  );
}

export function TemplatesView({ onApplyTemplate, config }: TemplatesViewProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f8fa] px-4 py-8 sm:px-8 dark:bg-[#010409] studio-scroll">
      <div className="mx-auto max-w-[1140px] space-y-8">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1f2328] dark:text-[#e6edf3] text-balance">
            Profile README Templates
          </h1>
          <p className="text-sm sm:text-[15px] text-[#656d76] dark:text-[#8b949e] leading-relaxed">
            Pick a layout style to apply instantly. Your username ({config.username.trim() || 'your-username'}), projects, bio, and social links stay intact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATE_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="flex flex-col rounded-lg border border-[#d0d7de] bg-white overflow-hidden transition-colors hover:border-[#2f81f7] dark:border-[#30363d] dark:bg-[#161b22] dark:hover:border-[#58a6ff]"
            >
              <TemplateThumbnail preset={preset} />

              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs text-[#656d76] dark:text-[#8b949e]">
                  {preset.audience}
                </div>
                <h2 className="mt-1 text-lg font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                  {preset.name}
                </h2>
                <p className="mt-2 text-sm text-[#656d76] dark:text-[#8b949e] leading-relaxed flex-1">
                  {preset.description}
                </p>

                <div className="mt-4 pt-3 border-t border-[#d0d7de] dark:border-[#30363d] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#656d76] dark:text-[#8b949e] truncate">
                    {preset.highlights.slice(0, 2).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onApplyTemplate(preset)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1f2328] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#32383f] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#e6edf3] dark:text-[#0d1117] dark:hover:bg-white"
                  >
                    <span>Use template</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
