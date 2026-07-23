export function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            /* Grid */
            linear-gradient(to right, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 1px),
            /* Primary glow */
            radial-gradient(ellipse 80% 40% at 50% -15%, color-mix(in srgb, var(--primary) 20%, transparent), transparent),
            /* Secondary glow */
            radial-gradient(ellipse 50% 35% at 85% 100%, color-mix(in srgb, var(--secondary) 15%, transparent), transparent)
          `,
          backgroundSize: "48px 48px, 48px 48px, auto, auto",
          backgroundRepeat: "repeat, repeat, no-repeat, no-repeat",
        }}
      />
      <div className="bg-noise absolute inset-0 opacity-[0.04] mix-blend-overlay" />
    </div>
  );
}
