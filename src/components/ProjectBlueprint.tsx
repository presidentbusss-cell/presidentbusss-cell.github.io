import type { EngineeringProject } from '@/data/portfolio';

interface ProjectBlueprintProps {
  variant: EngineeringProject['blueprint'];
}

export default function ProjectBlueprint({ variant }: ProjectBlueprintProps) {
  if (variant === 'sanad') {
    const spokes = Array.from({ length: 12 }, (_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      return {
        x1: 220 + Math.cos(angle) * 34,
        y1: 100 + Math.sin(angle) * 34,
        x2: 220 + Math.cos(angle) * 74,
        y2: 100 + Math.sin(angle) * 74,
        cx: 220 + Math.cos(angle) * 78,
        cy: 100 + Math.sin(angle) * 78,
      };
    });
    return (
      <svg viewBox="0 0 440 200" className="h-full w-full" aria-hidden="true">
        <circle cx="220" cy="100" r="78" fill="none" stroke="var(--ea-border-strong)" strokeDasharray="3 4" />
        <circle cx="220" cy="100" r="54" fill="none" stroke="var(--ea-hairline)" />
        {spokes.map((s, idx) => (
          <g key={idx}>
            <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="var(--ea-border-strong)" strokeWidth="1.2" />
            <circle
              cx={s.cx}
              cy={s.cy}
              r={idx % 3 === 0 ? 4.8 : 3.2}
              fill={idx % 3 === 0 ? 'var(--ea-accent)' : 'var(--ea-sheet)'}
              stroke={idx % 3 === 0 ? 'var(--ea-accent)' : 'var(--ea-accent-2)'}
              strokeWidth="1.5"
            />
          </g>
        ))}
        <circle cx="220" cy="100" r="30" fill="color-mix(in srgb, var(--ea-accent-2) 16%, transparent)" stroke="var(--ea-accent-2)" strokeWidth="1.8" />
        <circle cx="220" cy="100" r="9" fill="var(--ea-accent)" />
        <line x1="40" y1="100" x2="112" y2="100" stroke="var(--ea-border-strong)" strokeWidth="1.2" />
        <line x1="328" y1="100" x2="400" y2="100" stroke="var(--ea-border-strong)" strokeWidth="1.2" />
        <rect x="28" y="88" width="24" height="24" rx="4" fill="var(--ea-sheet)" stroke="var(--ea-border-strong)" />
        <rect x="388" y="88" width="24" height="24" rx="4" fill="var(--ea-sheet)" stroke="var(--ea-border-strong)" />
      </svg>
    );
  }

  if (variant === 'wege') {
    return (
      <svg viewBox="0 0 440 200" className="h-full w-full" aria-hidden="true">
        <path d="M 54 100 C 120 38, 160 162, 220 100 C 280 38, 320 162, 386 100" fill="none" stroke="var(--ea-accent)" strokeWidth="2.4" />
        <path d="M 54 100 C 120 162, 160 38, 220 100 C 280 162, 320 38, 386 100" fill="none" stroke="var(--ea-border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
        {[54, 137, 220, 303, 386].map((x, idx) => (
          <g key={x}>
            <rect
              x={x - 16}
              y={84}
              width="32"
              height="32"
              rx="6"
              fill={idx === 2 ? 'var(--ea-accent)' : 'var(--ea-sheet)'}
              stroke={idx === 2 ? 'var(--ea-accent)' : 'var(--ea-border-strong)'}
              strokeWidth={idx === 2 ? '1.8' : '1.2'}
            />
            <circle cx={x} cy="100" r="4" fill={idx === 2 ? '#f3f5f9' : 'var(--ea-ink)'} />
          </g>
        ))}
        <line x1="54" y1="148" x2="386" y2="148" stroke="var(--ea-hairline)" strokeWidth="1" />
        <line x1="54" y1="52" x2="386" y2="52" stroke="var(--ea-hairline)" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'nodes') {
    const heights = [38, 58, 82, 104, 126];
    return (
      <svg viewBox="0 0 440 200" className="h-full w-full" aria-hidden="true">
        <line x1="60" y1="164" x2="380" y2="164" stroke="var(--ea-border-strong)" strokeWidth="1.3" />
        {heights.map((h, idx) => {
          const x = 86 + idx * 62;
          const y = 164 - h;
          const isTop = idx >= 3;
          return (
            <g key={x}>
              <rect
                x={x}
                y={y}
                width="34"
                height={h}
                rx="4"
                fill={isTop ? 'color-mix(in srgb, var(--ea-accent) 18%, transparent)' : 'var(--ea-sheet)'}
                stroke={isTop ? 'var(--ea-accent)' : 'var(--ea-border-strong)'}
                strokeWidth="1.5"
              />
              <circle cx={x + 17} cy={y - 12} r="3.8" fill={isTop ? 'var(--ea-accent-2)' : 'var(--ea-ink)'} />
            </g>
          );
        })}
        <polyline
          points="103,114 165,94 227,70 289,48 351,26"
          fill="none"
          stroke="var(--ea-accent)"
          strokeWidth="1.8"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  // Portfolio Architecture schematic: Static HTML shell + React Islands + Oxide CSS
  return (
    <svg viewBox="0 0 440 200" className="h-full w-full" aria-hidden="true">
      <rect x="64" y="34" width="312" height="132" rx="10" fill="none" stroke="var(--ea-border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
      <rect x="86" y="54" width="96" height="92" rx="6" fill="var(--ea-sheet)" stroke="var(--ea-border-strong)" strokeWidth="1.4" />
      <rect x="200" y="54" width="154" height="40" rx="6" fill="color-mix(in srgb, var(--ea-accent) 16%, transparent)" stroke="var(--ea-accent)" strokeWidth="1.6" />
      <rect x="200" y="106" width="70" height="40" rx="6" fill="var(--ea-sheet)" stroke="var(--ea-border-strong)" strokeWidth="1.4" />
      <rect x="284" y="106" width="70" height="40" rx="6" fill="color-mix(in srgb, var(--ea-accent-2) 18%, transparent)" stroke="var(--ea-accent-2)" strokeWidth="1.5" />
      <circle cx="134" cy="100" r="14" fill="var(--ea-accent)" />
      <circle cx="134" cy="100" r="5" fill="#f3f5f9" />
      <line x1="182" y1="74" x2="200" y2="74" stroke="var(--ea-accent)" strokeWidth="1.8" />
      <line x1="182" y1="126" x2="200" y2="126" stroke="var(--ea-border-strong)" strokeWidth="1.5" />
    </svg>
  );
}
