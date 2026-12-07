import { cx } from '@/lib/cx'

/** Illustration from the page designs (RealEstate.dc.html). */
export function BuildingPins({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 520" role="img" aria-label="ساختمان آپارتمانی با ۸ نقطه شماره‌دار برای بررسی‌های حقوقی: سند، رهن، فروشنده، وکالت‌نامه، ورثه، پارکینگ، پایان‌کار و مستأجر" className={cx('block h-auto w-full', className)}>
              <defs>
                <radialGradient id="reSun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#F2C35B" stopOpacity="0.8"></stop><stop offset="0.4" stopColor="#E0A526" stopOpacity="0.35"></stop><stop offset="1" stopColor="#E0A526" stopOpacity="0"></stop></radialGradient>
                <pattern id="reWin" width="44" height="66" patternUnits="userSpaceOnUse"><rect x="8" y="14" width="26" height="34" rx="3" fill="#F2C35B" fillOpacity="0.85"></rect><rect x="8" y="30" width="26" height="2" fill="#24345a"></rect></pattern>
                <pattern id="reWinDim" width="44" height="66" patternUnits="userSpaceOnUse"><rect x="8" y="14" width="26" height="34" rx="3" fill="#33466f"></rect></pattern>
                <linearGradient id="facade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a3c66"></stop><stop offset="1" stopColor="#1f2d4d"></stop></linearGradient>
              </defs>
              <circle cx="420" cy="120" r="130" fill="url(#reSun)"></circle>
              <path d="M0 380 L90 300 L160 340 L250 270 L330 330 L420 290 L560 350 V440 H0 Z" fill="#1a2742"></path>
              <rect x="140" y="112" width="260" height="328" rx="6" fill="url(#facade)"></rect>
              <rect x="132" y="100" width="276" height="16" rx="4" fill="#33466f"></rect>
              <rect x="318" y="72" width="44" height="30" rx="4" fill="#2a3c66"></rect>
              <rect x="160" y="128" width="220" height="264" fill="url(#reWinDim)"></rect>
              <rect x="204" y="128" width="44" height="66" fill="url(#reWin)"></rect>
              <rect x="292" y="194" width="88" height="66" fill="url(#reWin)"></rect>
              <rect x="160" y="260" width="44" height="66" fill="url(#reWin)"></rect>
              <rect x="248" y="326" width="44" height="66" fill="url(#reWin)"></rect>
              <g fill="#1b2741"><rect x="140" y="192" width="260" height="4"></rect><rect x="140" y="258" width="260" height="4"></rect><rect x="140" y="324" width="260" height="4"></rect></g>
              <rect x="400" y="200" width="96" height="240" rx="4" fill="#1b2741"></rect>
              <rect x="412" y="214" width="72" height="200" fill="url(#reWinDim)"></rect>
              <rect x="412" y="234" width="28" height="34" rx="3" fill="#F2C35B" fillOpacity="0.9"></rect>
              <circle cx="426" cy="246" r="5" fill="#1b2741"></circle><rect x="420" y="252" width="12" height="16" rx="5" fill="#1b2741"></rect>
              <rect x="236" y="392" width="68" height="8" rx="3" fill="#E0A526"></rect>
              <rect x="246" y="400" width="48" height="40" rx="4" fill="#F8F5EF" fillOpacity="0.92"></rect>
              <rect x="0" y="440" width="560" height="5" fill="#E0A526"></rect>
              <rect x="140" y="445" width="260" height="62" fill="#101828"></rect>
              <path d="M400 445 L460 507 H400 Z" fill="#131c2e"></path>
              <g><rect x="176" y="474" width="76" height="22" rx="9" fill="#475467"></rect><rect x="190" y="464" width="44" height="16" rx="6" fill="#5b6b86"></rect><circle cx="194" cy="498" r="6" fill="#0b1220"></circle><circle cx="236" cy="498" r="6" fill="#0b1220"></circle></g>
              <rect x="292" y="476" width="72" height="22" rx="3" fill="none" stroke="#475467" strokeWidth="2" strokeDasharray="6 4"></rect>
              <g><rect x="206" y="214" width="26" height="20" rx="4" fill="#E0A526"></rect><path d="M211 214 V206 A8 8 0 0 1 227 206 V214" fill="none" stroke="#E0A526" strokeWidth="4"></path><circle cx="219" cy="224" r="3" fill="#101828"></circle></g>
              <g><circle cx="330" cy="402" r="8" fill="#F2C35B"></circle><rect x="320" y="412" width="20" height="28" rx="8" fill="#cbd5e1"></rect><rect x="338" y="418" width="16" height="20" rx="2" fill="#F8F5EF" transform="rotate(8 346 428)"></rect></g>
              <g className="float"><g transform="translate(30 150) rotate(-10)"><rect width="74" height="94" rx="8" fill="#F8F5EF"></rect><rect x="30" y="14" width="34" height="6" rx="3" fill="#101828"></rect><rect x="12" y="28" width="52" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="20" y="40" width="44" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="16" y="52" width="48" height="5" rx="2.5" fill="#cfc8ba"></rect><circle cx="20" cy="76" r="10" fill="#E0A526"></circle></g></g>
              <g fontFamily="Vazirmatn, Tahoma, sans-serif" fontWeight="800" fontSize="14" textAnchor="middle">
                <g><circle className="pulse-ring" cx="96" cy="140" r="15" fill="#E0A526"></circle><circle cx="96" cy="140" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="96" y="145" fill="#101828">۱</text></g>
                <g><circle className="pulse-ring" cx="242" cy="200" r="15" fill="#E0A526"></circle><circle cx="242" cy="200" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="242" y="205" fill="#101828">۲</text></g>
                <g><circle cx="312" cy="384" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="312" y="389" fill="#101828">۳</text></g>
                <g><circle cx="368" cy="410" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="368" y="415" fill="#101828">۴</text></g>
                <g><circle cx="378" cy="180" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="378" y="185" fill="#101828">۵</text></g>
                <g><circle className="pulse-ring" cx="270" cy="476" r="15" fill="#E0A526"></circle><circle cx="270" cy="476" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="270" y="481" fill="#101828">۶</text></g>
                <g><circle cx="378" cy="66" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="378" y="71" fill="#101828">۷</text></g>
                <g><circle cx="470" cy="236" r="15" fill="#E0A526" stroke="#0b1220" strokeWidth="3"></circle><text x="470" y="241" fill="#101828">۸</text></g>
              </g>
            </svg>
  )
}
