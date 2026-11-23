import { profile } from '../data/profile'

/**
 * Elemento decorativo: estrela dourada 3D, brilhante, com flutuação discreta.
 * Desenho original (sem rosto/personagem).
 *
 * Para usar outra imagem no lugar, defina `decorImage` em src/data/profile.ts.
 */
export function DecorStar() {
  return (
    <div className="decor" aria-hidden="true">
      {profile.decorImage ? (
        <img src={profile.decorImage} alt="" className="decor__star decor__star--img" />
      ) : (
        <svg viewBox="0 0 240 240" className="decor__star">
          <defs>
            <radialGradient id="star-body" cx="40%" cy="32%" r="75%">
              <stop offset="0" stopColor="#fffbd1" />
              <stop offset=".28" stopColor="#ffe94d" />
              <stop offset=".7" stopColor="#ffc400" />
              <stop offset="1" stopColor="#e08a00" />
            </radialGradient>
            <linearGradient id="star-rim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff3a0" />
              <stop offset="1" stopColor="#c46f00" />
            </linearGradient>
            <radialGradient id="star-core" cx="45%" cy="40%" r="60%">
              <stop offset="0" stopColor="#fffde8" stopOpacity=".95" />
              <stop offset=".6" stopColor="#fff07a" stopOpacity=".55" />
              <stop offset="1" stopColor="#ffd21a" stopOpacity="0" />
            </radialGradient>
            <filter id="star-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#b26a00" floodOpacity=".35" />
            </filter>
            <filter id="star-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          {/* halo */}
          <circle cx="120" cy="122" r="78" fill="#ffe14d" opacity=".35" filter="url(#star-glow)" />

          {/* corpo arredondado */}
          <path
            filter="url(#star-shadow)"
            d="M120 22c9 0 13 7 18 17l18 38 42 6c11 2 18 6 20 13 3 8-2 15-10 23l-31 30 8 42c2 11 0 19-7 23-7 5-15 3-25-3l-33-19-33 19c-10 6-18 8-25 3-7-4-9-12-7-23l8-42-31-30c-8-8-13-15-10-23 2-7 9-11 20-13l42-6 18-38c5-10 9-17 18-17Z"
            fill="url(#star-body)"
            stroke="url(#star-rim)"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* volume interno (chanfro) */}
          <path
            d="M120 52c5 0 7 4 10 10l13 27c2 4 5 6 9 7l30 4c-15 7-30 14-41 26-2 2-3 6-3 9l6 31-24-14c-4-2-7-2-11 0l-24 14 6-31c0-3-1-7-3-9-11-12-26-19-41-26l30-4c4-1 7-3 9-7l13-27c3-6 5-10 10-10Z"
            fill="url(#star-core)"
          />
          {/* brilho especular */}
          <path d="M106 46c5-10 14-12 18-6l-12 27c-3 6-9 7-11 2-2-6 1-15 5-23Z" fill="#fff" opacity=".85" />
          <ellipse cx="74" cy="96" rx="12" ry="5" transform="rotate(-18 74 96)" fill="#fff" opacity=".55" />
        </svg>
      )}
      <span className="decor__spark decor__spark--a" />
      <span className="decor__spark decor__spark--b" />
      <span className="decor__spark decor__spark--c" />
    </div>
  )
}
