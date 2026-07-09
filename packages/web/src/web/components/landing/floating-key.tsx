type KeyIcon = "up" | "down" | "left" | "right" | "cmd";

const glyphs: Record<KeyIcon, React.ReactNode> = {
  up: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  down: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 5V19M12 19L6 13M12 19L18 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  left: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M20 12H6M6 12L15 4M6 12L15 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  right: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 12H18M18 12L11 6M18 12L11 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cmd: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M8 6a2 2 0 100 4h1V6H8zm0 0a2 2 0 110 4H8V6zM16 18a2 2 0 100-4h-1v4h1zm0 0a2 2 0 110-4h1v4h-1zM6 16a2 2 0 104 0v-1H6v1zm0 0a2 2 0 108 0v1H6v-1zM18 8a2 2 0 10-4 0v1h4V8zm0 0a2 2 0 10-8 0V7h8v1z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
};

export function FloatingKey({
  icon,
  className = "",
  rotate = 0,
  delay = 0,
  size = 76,
}: {
  icon: KeyIcon;
  className?: string;
  rotate?: number;
  delay?: number;
  size?: number;
}) {
  return (
    <div
      className={`absolute animate-float ${className}`}
      style={{ "--rot": `${rotate}deg`, animationDelay: `${delay}s`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
    >
      <div
        className="flex items-center justify-center rounded-2xl bg-white/70 text-slate-400 shadow-[0_10px_40px_rgba(90,120,255,0.35)] backdrop-blur-sm ring-1 ring-white/80"
        style={{ width: size, height: size, boxShadow: "0 0 50px 4px rgba(120,150,255,0.35), 0 15px 30px rgba(90,110,220,0.18)" }}
      >
        {glyphs[icon]}
      </div>
    </div>
  );
}
