type ProjectVisualProps = {
  kind: "risk" | "store" | "api";
};

export function ProjectVisual({ kind }: ProjectVisualProps) {
  if (kind === "risk") {
    return (
      <div className="relative h-full min-h-[240px] overflow-hidden bg-forest p-5 site-grid">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            Conceptual dashboard
          </span>
          <span className="rounded-[4px] border border-secondary/35 px-2 py-1 font-mono text-[10px] text-muted">
            Sample data
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["Queue", "Review", "Closed"].map((label) => (
            <div key={label} className="rounded-[4px] border border-secondary/30 bg-navy p-3">
              <p className="text-[11px] text-muted">{label}</p>
              <p className="mt-2 text-lg text-offwhite">—</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-[4px] border border-secondary/30 bg-navy p-3">
          <div className="mb-3 flex gap-2">
            <span className="h-2 w-16 rounded-sm bg-emerald/80" />
            <span className="h-2 w-10 rounded-sm bg-mint/30" />
            <span className="h-2 w-20 rounded-sm bg-white/10" />
          </div>
          <div className="space-y-2">
            {[72, 54, 86, 41].map((width) => (
              <div key={width} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-mint/50" />
                <span
                  className="h-2 rounded-sm bg-white/10"
                  style={{ width: `${width}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "store") {
    return (
      <div className="relative h-full min-h-[240px] overflow-hidden bg-navy p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
            Storefront study
          </span>
          <span className="font-mono text-[10px] text-muted">In progress</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["Kitchen", "Laundry", "Climate", "Care"].map((label) => (
            <div
              key={label}
              className="rounded-[4px] border border-secondary/30 bg-forest p-3"
            >
              <div className="mb-6 h-12 rounded-[3px] bg-white/5" />
              <p className="text-sm text-offwhite">{label}</p>
              <p className="mt-1 text-[11px] text-muted">Category</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[240px] overflow-hidden bg-obsidian p-5 font-mono">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.2em] text-mint">
          API console
        </span>
        <span className="text-[10px] text-muted">Practice project</span>
      </div>
      <div className="rounded-[4px] border border-secondary/30 bg-forest p-4 text-[12px] leading-6 text-mint">
        <p>
          <span className="text-emerald">GET</span> /api/listings
        </p>
        <p className="text-muted">Authorization: sample-token</p>
        <p className="mt-3 text-offwhite">{"{"}</p>
        <p className="pl-4 text-muted">&quot;status&quot;: &quot;ok&quot;,</p>
        <p className="pl-4 text-muted">&quot;resource&quot;: &quot;listing&quot;</p>
        <p className="text-offwhite">{"}"}</p>
      </div>
    </div>
  );
}
