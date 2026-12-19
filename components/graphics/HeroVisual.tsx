export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden lg:max-w-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-[6px] border border-mint/15 bg-forest/70 site-grid" />
      <div className="absolute inset-5 rounded-[6px] border border-white/5" />

      <svg
        viewBox="0 0 460 560"
        className="relative h-full w-full max-w-full"
        fill="none"
      >
        <rect x="36" y="56" width="248" height="156" rx="6" fill="#424769" stroke="rgba(112,119,161,0.4)" />
        <rect x="56" y="78" width="86" height="8" rx="2" fill="#F6B17A" />
        <rect x="56" y="98" width="168" height="6" rx="2" fill="rgba(247,245,242,0.18)" />
        <rect x="56" y="114" width="142" height="6" rx="2" fill="rgba(247,245,242,0.12)" />
        <rect x="56" y="138" width="92" height="48" rx="4" fill="#2D3250" stroke="rgba(112,119,161,0.32)" />
        <rect x="160" y="138" width="104" height="48" rx="4" fill="#2D3250" stroke="rgba(112,119,161,0.32)" />
        <text x="56" y="204" fill="#F6B17A" fontSize="11" fontFamily="ui-monospace, monospace">
          01  INTERFACE
        </text>

        <rect x="108" y="214" width="248" height="156" rx="6" fill="#2D3250" stroke="rgba(112,119,161,0.36)" />
        <text x="128" y="246" fill="#C0C3D1" fontSize="11" fontFamily="ui-monospace, monospace">
          state.workflow
        </text>
        <text x="128" y="270" fill="#F7F5F2" fontSize="13" fontFamily="ui-monospace, monospace">
          resolve(view, rules)
        </text>
        <rect x="128" y="286" width="196" height="1" fill="rgba(112,119,161,0.34)" />
        <text x="128" y="310" fill="#F6B17A" fontSize="12" fontFamily="ui-monospace, monospace">
          api.get(/risk/profile)
        </text>
        <text x="128" y="354" fill="#F6B17A" fontSize="11" fontFamily="ui-monospace, monospace">
          02  LOGIC
        </text>

        <rect x="176" y="372" width="248" height="128" rx="6" fill="#20243D" stroke="rgba(112,119,161,0.4)" />
        <rect x="196" y="390" width="208" height="22" rx="3" fill="#424769" />
        <rect x="196" y="420" width="208" height="22" rx="3" fill="#424769" />
        <rect x="196" y="450" width="128" height="22" rx="3" fill="#F6B17A" />
        <text x="196" y="490" fill="#F6B17A" fontSize="11" fontFamily="ui-monospace, monospace">
          03  DATA
        </text>

        <path d="M284 148 L284 214" stroke="#F6B17A" strokeWidth="1.2" />
        <path d="M356 330 L356 372" stroke="#F6B17A" strokeWidth="1.2" />
        <circle cx="284" cy="148" r="3" fill="#F6B17A" />
        <circle cx="356" cy="372" r="3" fill="#F6B17A" />
      </svg>

      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-mint/15 pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          System view
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mint">
          FR / 2026
        </span>
      </div>
    </div>
  );
}
