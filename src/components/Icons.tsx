import type { SVGProps } from 'react'

/**
 * Conjunto único de ícones vetoriais (24×24), traço arredondado e
 * preenchimentos sólidos — mesma família visual em todo o sistema.
 */
type P = SVGProps<SVGSVGElement> & { size?: number }

function Svg({ size = 24, children, ...rest }: P) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const IconHome = (p: P) => (
  <Svg {...p}>
    <path d="M3.5 11.2 12 4l8.5 7.2" />
    <path d="M5.8 9.6V19a1 1 0 0 0 1 1h3.7v-5.2h3V20h3.7a1 1 0 0 0 1-1V9.6" fill="currentColor" fillOpacity=".18" />
  </Svg>
)

export const IconWifi = (p: P) => (
  <Svg {...p}>
    <path d="M2.5 9a14 14 0 0 1 19 0" />
    <path d="M5.8 12.4a9.2 9.2 0 0 1 12.4 0" />
    <path d="M9.1 15.8a4.5 4.5 0 0 1 5.8 0" />
    <circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconBattery = (p: P) => (
  <Svg {...p} viewBox="0 0 28 24">
    <rect x="2" y="6.5" width="21" height="11" rx="3" />
    <rect x="4.6" y="9" width="11.5" height="6" rx="1.4" fill="currentColor" stroke="none" />
    <path d="M25.5 10.5v3" strokeWidth={2.4} />
  </Svg>
)

export const IconFolder = (p: P) => (
  <Svg {...p}>
    <path
      d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.2h7.4A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z"
      fill="currentColor"
      fillOpacity=".22"
    />
    <path d="M3 10.2h18" />
  </Svg>
)

export const IconDoc = (p: P) => (
  <Svg {...p}>
    <path d="M6.5 3h7.8L19 7.7V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="currentColor" fillOpacity=".16" />
    <path d="M14 3v5h5" />
    <path d="M8 12.5h8M8 16h8M8 9h3" />
  </Svg>
)

export const IconMail = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.6" fill="currentColor" fillOpacity=".16" />
    <path d="m4 7.5 8 6 8-6" />
  </Svg>
)

export const IconGallery = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2.6" fill="currentColor" fillOpacity=".16" />
    <path d="m3.8 17.2 5-5.2 3.6 3.6 2.4-2.4 5.4 5" />
    <circle cx="15.8" cy="9" r="1.7" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconGear = (p: P) => (
  <Svg {...p}>
    <path
      d="M10.3 3.3h3.4l.5 2.4 1.7 1 2.3-.8 1.7 3-1.8 1.6v2l1.8 1.6-1.7 3-2.3-.8-1.7 1-.5 2.4h-3.4l-.5-2.4-1.7-1-2.3.8-1.7-3 1.8-1.6v-2L3.9 8.9l1.7-3 2.3.8 1.7-1Z"
      fill="currentColor"
      fillOpacity=".16"
    />
    <circle cx="12" cy="12" r="2.8" />
  </Svg>
)

export const IconUser = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.8" fill="currentColor" fillOpacity=".2" />
    <path d="M4.5 20.5c.8-3.9 3.8-6 7.5-6s6.7 2.1 7.5 6" fill="currentColor" fillOpacity=".2" />
  </Svg>
)

export const IconSpark = (p: P) => (
  <Svg {...p}>
    <path d="M12 3.5c.6 4.3 2.4 6.3 6.5 7-4.1.8-5.9 2.8-6.5 7.2-.6-4.4-2.4-6.4-6.5-7.2 4.1-.7 5.9-2.7 6.5-7Z" fill="currentColor" fillOpacity=".25" />
    <path d="M18.5 3.5v3M17 5h3" strokeWidth={1.8} />
  </Svg>
)

export const IconMusic = (p: P) => (
  <Svg {...p}>
    <path d="M9 17.5V5.8l10-2.3v11.7" />
    <ellipse cx="6.6" cy="17.6" rx="2.6" ry="2.2" fill="currentColor" />
    <ellipse cx="16.6" cy="15.3" rx="2.6" ry="2.2" fill="currentColor" />
    <path d="M9 9.2 19 6.9" />
  </Svg>
)

export const IconBall = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m12 8.2 3.3 2.4-1.3 3.9h-4L8.7 10.6Z" fill="currentColor" />
    <path d="M12 8.2V3.6M15.3 10.6l4.2-1.5M14 14.5l2.6 3.6M10 14.5l-2.6 3.6M8.7 10.6 4.5 9.1" strokeWidth={1.6} />
  </Svg>
)

export const IconPalette = (p: P) => (
  <Svg {...p}>
    <path
      d="M12 3.5a8.5 8.5 0 0 0 0 17c1.3 0 1.9-.8 1.9-1.7 0-1.3-1.1-1.6-1.1-2.7 0-1 .8-1.6 1.8-1.6h2.2a3.7 3.7 0 0 0 3.7-3.8C20.5 6.9 16.7 3.5 12 3.5Z"
      fill="currentColor"
      fillOpacity=".16"
    />
    <circle cx="7.8" cy="11" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="10.4" cy="7.2" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="15" cy="7.6" r="1.3" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconChevronLeft = (p: P) => (
  <Svg {...p} strokeWidth={2.8}>
    <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
  </Svg>
)

export const IconChevronRight = (p: P) => (
  <Svg {...p} strokeWidth={2.8}>
    <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
  </Svg>
)

export const IconGrid = (p: P) => (
  <Svg {...p} stroke="none" fill="currentColor">
    <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2.2" />
    <rect x="13" y="3.5" width="7.5" height="7.5" rx="2.2" />
    <rect x="3.5" y="13" width="7.5" height="7.5" rx="2.2" />
    <rect x="13" y="13" width="7.5" height="7.5" rx="2.2" />
  </Svg>
)

export const IconClose = (p: P) => (
  <Svg {...p} strokeWidth={2.6}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
)

export const IconCopy = (p: P) => (
  <Svg {...p}>
    <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.4" fill="currentColor" fillOpacity=".16" />
    <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
  </Svg>
)

export const IconCheck = (p: P) => (
  <Svg {...p} strokeWidth={2.6}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
)

export const IconDownload = (p: P) => (
  <Svg {...p}>
    <path d="M12 4v10.5M7.5 10.5 12 15l4.5-4.5" />
    <path d="M4.5 16.5V18a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.5" />
  </Svg>
)

export const IconExternal = (p: P) => (
  <Svg {...p}>
    <path d="M14 4h6v6M20 4l-8.5 8.5" />
    <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
  </Svg>
)

export const IconLinkedIn = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fillOpacity=".16" />
    <path d="M7.8 10.5V16.5M7.8 7.6v.1M11.4 16.5v-6M11.4 13c0-1.6 1-2.6 2.4-2.6s2.2.9 2.2 2.6v3.5" strokeWidth={2.2} />
  </Svg>
)

export const IconInstagram = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="currentColor" fillOpacity=".16" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconBehance = (p: P) => (
  <Svg {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="currentColor" fillOpacity=".16" />
    <path d="M6.5 8.5v7h3a1.9 1.9 0 0 0 0-3.8h-3M6.5 11.7h2.6a1.6 1.6 0 0 0 0-3.2H6.5" strokeWidth={1.7} />
    <path d="M13.5 13h4.3a2.2 2.2 0 1 0-.6 1.7M14.2 8.8h3" strokeWidth={1.7} />
  </Svg>
)

export const IconPhone = (p: P) => (
  <Svg {...p}>
    <path d="M6.6 3.8 9 3.5l1.5 4-1.9 1.3a10.5 10.5 0 0 0 6.6 6.6l1.3-1.9 4 1.5-.3 2.4a2.3 2.3 0 0 1-2.4 2A15.6 15.6 0 0 1 4.6 6.2a2.3 2.3 0 0 1 2-2.4Z" fill="currentColor" fillOpacity=".16" />
  </Svg>
)

export const IconSun = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity=".25" />
    <path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
  </Svg>
)

export const IconMoon = (p: P) => (
  <Svg {...p}>
    <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" fill="currentColor" fillOpacity=".25" />
  </Svg>
)

export const IconMonitor = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="12.5" rx="2.4" fill="currentColor" fillOpacity=".16" />
    <path d="M9 20h6M12 16.5V20" />
  </Svg>
)

export const IconMotion = (p: P) => (
  <Svg {...p}>
    <circle cx="15" cy="12" r="4.5" fill="currentColor" fillOpacity=".25" />
    <path d="M3 9h5M2 12h4.5M3 15h5" />
  </Svg>
)

export const IconPlus = (p: P) => (
  <Svg {...p} strokeWidth={2.8}>
    <path d="M12 5.5v13M5.5 12h13" />
  </Svg>
)

export const IconArrowLeft = (p: P) => (
  <Svg {...p} strokeWidth={2.4}>
    <path d="M19 12H5.5M11 5.5 4.5 12l6.5 6.5" />
  </Svg>
)

export const IconPin = (p: P) => (
  <Svg {...p}>
    <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" fill="currentColor" fillOpacity=".16" />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
)
