import { profile } from '../data/profile'

/**
 * Avatar no estilo Mii (Wii), desenhado em SVG a partir da foto do Caio:
 * cabelo curto, escuro e cacheado; sobrancelhas marcadas; olhos castanhos;
 * barba e bigode curtos; pele morena clara. Volume 3D com gradientes suaves.
 *
 * Para trocar por uma arte própria, defina `avatarImage` em src/data/profile.ts.
 */

const HAIR = '#17100d'

// Cachos em fileiras sobre o topo da cabeça (posições fixas = desenho estável)
function curls() {
  const out: { x: number; y: number; r: number }[] = []
  const rows = [
    { cy: 88, radius: 42, from: 190, to: 350, count: 13, r: 9 },
    { cy: 88, radius: 32, from: 200, to: 340, count: 10, r: 9 },
    { cy: 88, radius: 21, from: 212, to: 328, count: 6, r: 8.5 },
  ]
  for (const row of rows) {
    for (let i = 0; i < row.count; i++) {
      const a = ((row.from + ((row.to - row.from) * i) / (row.count - 1)) * Math.PI) / 180
      const j = (((i * 53) % 9) - 4) * 0.35
      out.push({ x: 100 + Math.cos(a) * (row.radius + j), y: row.cy + Math.sin(a) * (row.radius + j * 0.6), r: row.r + (i % 3) * 0.7 })
    }
  }
  return out
}
const CURLS = curls()

export function MiiAvatar({ className }: { className?: string }) {
  if (profile.avatarImage) {
    return <img className={className} src={profile.avatarImage} alt={`Avatar de ${profile.fullName}`} />
  }

  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label={`Avatar de ${profile.fullName} no estilo Mii`}>
      <defs>
        {/* pele com volume: luz no alto à esquerda, sombra nas bordas */}
        <radialGradient id="mii-skin" cx="42%" cy="34%" r="72%">
          <stop offset="0" stopColor="#e7b48e" />
          <stop offset=".55" stopColor="#cf9670" />
          <stop offset="1" stopColor="#a86d4b" />
        </radialGradient>
        <linearGradient id="mii-neck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#94593a" />
          <stop offset="1" stopColor="#bf855f" />
        </linearGradient>
        <radialGradient id="mii-ear" cx="40%" cy="40%" r="70%">
          <stop offset="0" stopColor="#d9a079" />
          <stop offset="1" stopColor="#a56a48" />
        </radialGradient>
        <radialGradient id="mii-curl" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#4b382e" />
          <stop offset=".45" stopColor="#21160f" />
          <stop offset="1" stopColor="#0d0806" />
        </radialGradient>
        <radialGradient id="mii-hair" cx="45%" cy="25%" r="80%">
          <stop offset="0" stopColor="#2e211a" />
          <stop offset="1" stopColor={HAIR} />
        </radialGradient>
        <linearGradient id="mii-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfcfd" />
          <stop offset="1" stopColor="#d6dde6" />
        </linearGradient>
        <radialGradient id="mii-iris" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#8a5a34" />
          <stop offset="1" stopColor="#3f2414" />
        </radialGradient>
        <filter id="mii-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0b3d7a" floodOpacity=".25" />
        </filter>
      </defs>

      <g filter="url(#mii-soft)">
        {/* corpo: camiseta clara com gola escura (proporção esguia do Mii) */}
        <path d="M38 202c3-24 17-36 40-40l9-2h26l9 2c23 4 37 16 40 40Z" fill="url(#mii-shirt)" />
        <path d="M60 172c-6 7-9 17-10 30M140 172c6 7 9 17 10 30" stroke="#c3ccd7" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M82 160c4 9 10 13 18 13s14-4 18-13" fill="none" stroke="#2a2f37" strokeWidth="6" strokeLinecap="round" />

        {/* pescoço */}
        <path d="M87 134h26v26c-4 6-8 8-13 8s-9-2-13-8Z" fill="url(#mii-neck)" />

        {/* orelhas */}
        <ellipse cx="56" cy="102" rx="9" ry="12.5" fill="url(#mii-ear)" />
        <ellipse cx="144" cy="102" rx="9" ry="12.5" fill="url(#mii-ear)" />
        <path d="M54 97c3 1 4 5 3 9" stroke="#93583a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M146 97c-3 1-4 5-3 9" stroke="#93583a" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* cabeça: oval do Mii, bochechas largas e queixo arredondado */}
        <path d="M100 44c27 0 43 20 43 49 0 33-18 59-43 59S57 126 57 93c0-29 16-49 43-49Z" fill="url(#mii-skin)" />
        {/* brilho da testa */}
        <ellipse cx="90" cy="70" rx="22" ry="10" fill="#fff" opacity=".16" />
        {/* bochechas */}
        <ellipse cx="74" cy="117" rx="9" ry="5" fill="#d9776a" opacity=".16" />
        <ellipse cx="126" cy="117" rx="9" ry="5" fill="#d9776a" opacity=".16" />

        {/* barba rente no maxilar */}
        <path d="M60 106c3 26 19 44 40 44s37-18 40-44c-4 12-9 20-16 24-7-4-15-6-24-6s-17 2-24 6c-7-4-12-12-16-24Z" fill={HAIR} opacity=".3" />
        {/* cavanhaque */}
        <path d="M88 136c3 8 7 12 12 12s9-4 12-12c-3 2-7 3.5-12 3.5s-9-1.5-12-3.5Z" fill={HAIR} opacity=".88" />
        {/* bigode fino */}
        <path d="M86 124.5c4-3.5 9-4.5 14-3.2 5-1.3 10-.3 14 3.2-4.5 1.2-9.5 1.2-14 .2-4.5 1-9.5 1-14-.2Z" fill={HAIR} opacity=".85" />

        {/* boca */}
        <path d="M91.5 131c5.5 2.6 11.5 2.6 17 0" fill="none" stroke="#7d3b30" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M95 134.2c3.4 1 6.6 1 10 0" fill="none" stroke="#b9775c" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />

        {/* nariz com volume */}
        <path d="M100 104c-1.5 5-3.5 9-6 11.5 3 2.4 9 2.4 12 0" fill="none" stroke="#9b6142" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="101.5" cy="109" rx="2.4" ry="4" fill="#f2c4a2" opacity=".55" />

        {/* olhos estilo Mii: amêndoa branca, íris grande, pálpebra marcada */}
        {[82.5, 117.5].map((cx, i) => {
          const d = i === 0 ? 1 : -1
          return (
            <g key={cx}>
              <path d={`M${cx - 9.5} 101c3-4.4 6.2-6 9.5-6s6.5 1.6 9.5 6c-3 3.8-6.2 5.4-9.5 5.4s-6.5-1.6-9.5-5.4Z`} fill="#fff" />
              <circle cx={cx + d * 0.6} cy="101" r="4.6" fill="url(#mii-iris)" />
              <circle cx={cx + d * 0.6} cy="101" r="2.3" fill="#120a06" />
              <circle cx={cx + d * 0.6 + 1.6} cy="99.3" r="1.25" fill="#fff" />
              <path d={`M${cx - 10.5} 101.4c3.2-5 6.8-6.9 10.5-6.9s7.3 1.9 10.5 6.9`} fill="none" stroke="#1a110d" strokeWidth="2.8" strokeLinecap="round" />
              <path d={`M${cx - 7.5} 106c2.4 1.2 4.9 1.7 7.5 1.7s5.1-.5 7.5-1.7`} fill="none" stroke="#8e5638" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
            </g>
          )
        })}

        {/* sobrancelhas grossas e marcadas */}
        <path d="M70 90.5c1.5-4 6-6.5 11.5-6.7 4-.2 8 .5 11 1.6.9.3.9 1.7-.1 1.9-7 1.2-13 3-19.6 5.6-1.8.7-3.4-.6-2.8-2.4Z" fill={HAIR} />
        <path d="M130 90.5c-1.5-4-6-6.5-11.5-6.7-4-.2-8 .5-11 1.6-.9.3-.9 1.7.1 1.9 7 1.2 13 3 19.6 5.6 1.8.7 3.4-.6 2.8-2.4Z" fill={HAIR} />

        {/* cabelo: laterais curtas (degradê) */}
        <path d="M58 100c-2-12 0-22 5-30l7 3c-4 8-6 16-6 26Z" fill={HAIR} opacity=".6" />
        <path d="M142 100c2-12 0-22-5-30l-7 3c4 8 6 16 6 26Z" fill={HAIR} opacity=".6" />

        {/* cabelo: volume cacheado com esferas 3D */}
        <path d="M59 88c-2-26 15-44 41-46 26 2 43 20 41 46-6-8-13-12-21-14-13-3-27-3-40 0-8 2-15 6-21 14Z" fill="url(#mii-hair)" />
        {CURLS.map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r={c.r} fill="url(#mii-curl)" />
        ))}
        {/* franja: cachos menores caindo na testa */}
        {[72, 83, 94, 106, 117, 128].map((x, i) => (
          <circle key={x} cx={x} cy={71 + (i % 2) * 3} r={6.8} fill="url(#mii-curl)" />
        ))}
      </g>
    </svg>
  )
}
