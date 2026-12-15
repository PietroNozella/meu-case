import type { projects } from '../content/projects';

type Variant = 'hero' | typeof projects[number]['id'];

export function Monogram() {
  return (
    <svg width="48" height="32" viewBox="28 30 120 80" fill="none" aria-hidden="true">
      <path stroke="currentColor" strokeWidth="12" d="M36 108V38H68A18 18 0 0 1 68 74H36M68 38H88M86 108V38H88L138 102H140V32"/>
    </svg>
  );
}

export function Blueprint({ variant }: { variant: Variant }) {
  const hero = variant === 'hero';
  const grid = 'grid-' + variant;
  const merge = hero ? 'M52 72H186C247 72 230 108 300 108H572' : 'M30 28H90C124 28 122 54 156 54H267';
  return (
    <svg className="blueprint" viewBox={hero ? '0 0 600 216' : '0 0 300 108'} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2">
      <defs>
        <pattern id={grid} width={hero ? 24 : 18} height={hero ? 24 : 18} patternUnits="userSpaceOnUse">
          <path d="M0 25V0H25" stroke="var(--grid)" strokeWidth="2"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" stroke="none" fill={'url(#' + grid + ')'}/>
      {(hero || variant === 'sigee') && <>
        {[1, -1].map(scale => (
          <g key={scale} transform={scale === 1 ? undefined : 'translate(0 ' + (hero ? 216 : 108) + ') scale(1 -1)'}>
            <path d={merge}/>
            {hero && <path className="signal" d={merge} pathLength="100" stroke="var(--accent)" strokeWidth="3"/>}
            <circle cx={hero ? 52 : 30} cy={hero ? 72 : 28} r="6" fill="var(--paper)"/>
          </g>
        ))}
        <circle className="node" cx={hero ? 300 : 156} cy={hero ? 108 : 54} r={hero ? 8 : 6}/>
        {hero ? <path d="M300 108H432M572 68V148" stroke="var(--accent)" strokeWidth="4"/>
          : <rect x="259" y="46" width="16" height="16" fill="var(--paper)"/>}
      </>}
      {variant === 'afero' && <>
        <path d="M30 54H266M122 54C178 54 164 21 214 21H266M122 54C178 54 164 87 214 87H266"/>
        <circle cx="30" cy="54" r="6" fill="var(--paper)"/>
        <circle className="node" cx="122" cy="54" r="6"/>
        {[21,54,87].map(y => <circle key={y} cx="266" cy={y} r="6" fill={y === 54 ? 'currentColor' : 'var(--paper)'}/>)}
      </>}
      {variant === 'moon' && <>
        <path d="M30 79C30 46 75 46 75 79C75 23 148 23 148 79C148 -3 270 -3 270 79"/>
        <circle cx="30" cy="79" r="6" fill="var(--paper)"/>
        <circle className="node" cx="75" cy="79" r="6"/>
        <circle className="node" cx="148" cy="79" r="6"/>
        <circle cx="270" cy="79" r="6" fill="var(--paper)"/>
      </>}
    </svg>
  );
}
