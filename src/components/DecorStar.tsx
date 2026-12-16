import { profile } from '../data/profile'

/**
 * Elemento decorativo: estrela de vidro (branca e azulada, translúcida), com flutuação discreta.
 * Fica em segundo plano para não disputar atenção com o avatar e o texto.
 * Desenho original gerado por código.
 *
 * Para usar outra imagem no lugar, defina `decorImage` em src/data/profile.ts.
 */

// Estrela de 5 pontas com pontas e cantos internos arredondados
const CX = 120
const CY = 126
const OUTER = 100
const INNER = 50
const TIP_ROUND = 0.2
const VALLEY_ROUND = 0.3

function starPath(outer = OUTER, inner = INNER) {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (-90 + i * 36) * (Math.PI / 180)
    pts.push({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r })
  }
  const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
  let d = ''
  pts.forEach((p, i) => {
    const prev = pts[(i + 9) % 10]
    const next = pts[(i + 1) % 10]
    const t = i % 2 === 0 ? TIP_ROUND : VALLEY_ROUND
    const a = lerp(p, prev, t)
    const b = lerp(p, next, t)
    d += `${i === 0 ? 'M' : 'L'}${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${p.x.toFixed(1)} ${p.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)} `
  })
  return d + 'Z'
}
const STAR = starPath()
const STAR_INNER = starPath(OUTER * 0.72, INNER * 0.72)

export function DecorStar() {
  return (
    <div className="decor" aria-hidden="true">
      {profile.decorImage ? (
        <img src={profile.decorImage} alt="" className="decor__star decor__star--img" />
      ) : (
        <svg viewBox="0 0 240 240" className="decor__star">
          <defs>
            <linearGradient id="glass-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--star-a)" />
              <stop offset="1" stopColor="var(--star-b)" />
            </linearGradient>
            <linearGradient id="glass-inner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="glass-shade" x1="0" y1="0" x2="0" y2="1">
              <stop offset=".5" stopColor="#7fa6cf" stopOpacity="0" />
              <stop offset="1" stopColor="#7fa6cf" stopOpacity=".28" />
            </linearGradient>
            <radialGradient id="glass-spec" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fff" stopOpacity=".95" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <filter id="glass-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#1e5fa8" floodOpacity=".2" />
            </filter>
            <clipPath id="glass-clip">
              <path d={STAR} />
            </clipPath>
          </defs>

          <g filter="url(#glass-shadow)">
            <path d={STAR} fill="url(#glass-fill)" stroke="var(--star-stroke)" strokeWidth="5" strokeLinejoin="round" />
          </g>
          <g clipPath="url(#glass-clip)">
            <rect width="240" height="240" fill="url(#glass-shade)" />
            {/* chanfro interno, como vidro moldado */}
            <path d={STAR_INNER} fill="url(#glass-inner)" opacity=".55" />
            <ellipse cx="96" cy="84" rx="26" ry="14" transform="rotate(-28 96 84)" fill="url(#glass-spec)" />
          </g>
        </svg>
      )}
      <span className="decor__spark decor__spark--a" />
      <span className="decor__spark decor__spark--b" />
      <span className="decor__spark decor__spark--c" />
    </div>
  )
}
