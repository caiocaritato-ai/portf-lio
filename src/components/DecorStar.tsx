import { profile } from '../data/profile'

/**
 * Elemento decorativo: estrela amarela 3D, gordinha e brilhante, com flutuação discreta.
 * Desenho original gerado por código (sem rosto/personagem).
 *
 * Para usar outra imagem no lugar, defina `decorImage` em src/data/profile.ts.
 */

// Estrela de 5 pontas com pontas e "cantos internos" arredondados.
// INNER mais alto = pontas mais grossas (visual mais fofo e volumoso).
const CX = 120
const CY = 126
const OUTER = 104
const INNER = 56
const TIP_ROUND = 0.2 // quanto arredondar as pontas (0–0,5)
const VALLEY_ROUND = 0.32 // quanto arredondar os cantos internos

function starPath() {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? OUTER : INNER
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

export function DecorStar() {
  return (
    <div className="decor" aria-hidden="true">
      {profile.decorImage ? (
        <img src={profile.decorImage} alt="" className="decor__star decor__star--img" />
      ) : (
        <svg viewBox="0 0 240 240" className="decor__star">
          <defs>
            {/* corpo: amarelo vivo com luz no alto à esquerda */}
            <radialGradient id="star-body" cx="38%" cy="30%" r="78%">
              <stop offset="0" stopColor="#fffbc2" />
              <stop offset=".22" stopColor="#fff35a" />
              <stop offset=".55" stopColor="#ffe100" />
              <stop offset=".85" stopColor="#f5c400" />
              <stop offset="1" stopColor="#e3a400" />
            </radialGradient>
            {/* sombra suave na parte de baixo para dar volume */}
            <linearGradient id="star-shade" x1="0" y1="0" x2="0" y2="1">
              <stop offset=".45" stopColor="#c98a00" stopOpacity="0" />
              <stop offset="1" stopColor="#c98a00" stopOpacity=".38" />
            </linearGradient>
            <radialGradient id="star-spec" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fff" stopOpacity=".95" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <filter id="star-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#a86e00" floodOpacity=".32" />
            </filter>
            <filter id="star-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <clipPath id="star-clip">
              <path d={STAR} />
            </clipPath>
          </defs>

          {/* brilho em volta */}
          <path d={STAR} fill="#ffe14d" opacity=".35" filter="url(#star-blur)" transform="translate(0 4)" />

          <g filter="url(#star-shadow)">
            <path d={STAR} fill="url(#star-body)" stroke="#e8a900" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <g clipPath="url(#star-clip)">
            <rect x="0" y="0" width="240" height="240" fill="url(#star-shade)" />
            {/* reflexos especulares */}
            <ellipse cx="92" cy="82" rx="30" ry="18" transform="rotate(-28 92 82)" fill="url(#star-spec)" />
            <ellipse cx="62" cy="118" rx="10" ry="5" transform="rotate(-18 62 118)" fill="#fff" opacity=".55" />
          </g>
        </svg>
      )}
      <span className="decor__spark decor__spark--a" />
      <span className="decor__spark decor__spark--b" />
      <span className="decor__spark decor__spark--c" />
    </div>
  )
}
