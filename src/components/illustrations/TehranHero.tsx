import { cx } from '@/lib/cx'

/** Illustration from the page designs (Main.dc.html). */
export function TehranHero({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 540" role="img" aria-label="تصویر تهران با برج میلاد و رشته‌کوه البرز در یک قاب مدرن، و یک سند مهرشده" className={cx('block h-auto w-full', className)}>
              <defs>
                <clipPath id="arch"><rect x="40" y="30" width="520" height="490" rx="36"></rect></clipPath>
                <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22355f"></stop><stop offset="0.55" stopColor="#16223d"></stop><stop offset="1" stopColor="#0e1628"></stop></linearGradient>
                <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#F2C35B" stopOpacity="0.95"></stop><stop offset="0.35" stopColor="#E0A526" stopOpacity="0.55"></stop><stop offset="1" stopColor="#E0A526" stopOpacity="0"></stop></radialGradient>
                <pattern id="win" width="24" height="30" patternUnits="userSpaceOnUse"><rect x="5" y="6" width="6" height="8" rx="1" fill="#E0A526" fillOpacity="0.85"></rect><rect x="14" y="6" width="6" height="8" rx="1" fill="#3a4b70"></rect><rect x="5" y="19" width="6" height="8" rx="1" fill="#3a4b70"></rect><rect x="14" y="19" width="6" height="8" rx="1" fill="#F2C35B" fillOpacity="0.7"></rect></pattern>
                <pattern id="winDim" width="24" height="30" patternUnits="userSpaceOnUse"><rect x="5" y="6" width="6" height="8" rx="1" fill="#2f3f62"></rect><rect x="14" y="6" width="6" height="8" rx="1" fill="#E0A526" fillOpacity="0.45"></rect><rect x="5" y="19" width="6" height="8" rx="1" fill="#2f3f62"></rect><rect x="14" y="19" width="6" height="8" rx="1" fill="#2f3f62"></rect></pattern>
                <filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="10"></feGaussianBlur></filter>
              </defs>
              <g clipPath="url(#arch)">
                <rect x="0" y="0" width="600" height="540" fill="url(#sky)"></rect>
                <circle cx="410" cy="200" r="120" fill="url(#sun)"></circle>
                <circle cx="410" cy="200" r="30" fill="#F2C35B" fillOpacity="0.9"></circle>
                <g className="twinkle"><circle cx="150" cy="120" r="1.6" fill="#F8F5EF"></circle><circle cx="230" cy="90" r="1.2" fill="#F8F5EF"></circle><circle cx="470" cy="120" r="1.4" fill="#F8F5EF"></circle><circle cx="330" cy="70" r="1.1" fill="#F8F5EF"></circle><circle cx="110" cy="190" r="1.2" fill="#F8F5EF"></circle></g>
                <path d="M40 340 L120 270 L170 300 L260 215 L330 270 L400 230 L470 275 L560 240 V540 H40 Z" fill="#26375c"></path>
                <path d="M240 234 L260 215 L282 236 L270 232 L260 242 L250 232 Z" fill="#4a5d86"></path>
                <path d="M385 243 L400 230 L416 245 L406 242 L400 249 L393 242 Z" fill="#4a5d86"></path>
                <path d="M40 370 L140 320 L230 350 L330 310 L440 345 L560 315 V540 H40 Z" fill="#1d2b49"></path>
                <g fill="#2f4170"><rect x="176" y="225" width="8" height="215"></rect><rect x="166" y="262" width="28" height="7" rx="3.5"></rect><ellipse cx="180" cy="250" rx="24" ry="13"></ellipse></g>
                <path d="M180 160 V237" stroke="#2f4170" strokeWidth="3"></path>
                <circle cx="180" cy="158" r="3" fill="#E0A526" className="twinkle"></circle>
                <g fill="#1b2741">
                  <rect x="56" y="350" width="74" height="190"></rect><rect x="138" y="322" width="58" height="218"></rect><rect x="206" y="372" width="62" height="168"></rect><rect x="384" y="336" width="84" height="204"></rect><rect x="476" y="360" width="76" height="180"></rect>
                </g>
                <g fill="url(#winDim)">
                  <rect x="64" y="362" width="58" height="170"></rect><rect x="146" y="334" width="42" height="200"></rect><rect x="214" y="384" width="46" height="150"></rect><rect x="392" y="348" width="68" height="186"></rect><rect x="484" y="372" width="60" height="160"></rect>
                </g>
                <g fill="#263555">
                  <rect x="92" y="404" width="96" height="136"></rect><rect x="290" y="300" width="78" height="240"></rect><rect x="398" y="414" width="118" height="126"></rect><rect x="236" y="430" width="58" height="110"></rect>
                </g>
                <rect x="290" y="292" width="78" height="10" fill="#2f4170"></rect>
                <g fill="url(#win)">
                  <rect x="100" y="416" width="80" height="120"></rect><rect x="298" y="314" width="62" height="222"></rect><rect x="406" y="426" width="102" height="110"></rect><rect x="244" y="442" width="42" height="94"></rect>
                </g>
                <rect x="0" y="512" width="600" height="28" fill="#0e1628"></rect>
              </g>
              <rect x="40" y="30" width="520" height="490" rx="36" fill="none" stroke="#E0A526" strokeWidth="2.5"></rect>
              <rect x="62" y="8" width="520" height="490" rx="36" fill="none" stroke="#F8F5EF" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="6 8"></rect>
              <g fill="none" stroke="#E0A526"><circle cx="410" cy="200" r="190" strokeOpacity="0.16"></circle><circle cx="410" cy="200" r="250" strokeOpacity="0.08"></circle></g>
    
              
              <g className="float">
                <g transform="translate(6 352) rotate(-8)">
                  <rect x="8" y="18" width="214" height="168" rx="12" fill="#000" fillOpacity="0.45" filter="url(#soft)"></rect>
                  <rect x="0" y="0" width="214" height="168" rx="12" fill="#F8F5EF"></rect>
                  <rect x="0" y="0" width="214" height="34" rx="12" fill="#efe7d6"></rect>
                  <rect x="0" y="22" width="214" height="12" fill="#efe7d6"></rect>
                  <text x="196" y="24" direction="rtl" textAnchor="start" fontFamily="Vazirmatn, Tahoma, sans-serif" fontWeight="800" fontSize="15" fill="#101828">دادنامه</text>
                  <rect x="114" y="52" width="82" height="7" rx="3.5" fill="#101828" fillOpacity="0.8"></rect>
                  <rect x="64" y="70" width="132" height="6" rx="3" fill="#cfc8ba"></rect>
                  <rect x="88" y="86" width="108" height="6" rx="3" fill="#cfc8ba"></rect>
                  <rect x="76" y="102" width="120" height="6" rx="3" fill="#cfc8ba"></rect>
                  <rect x="120" y="118" width="76" height="6" rx="3" fill="#cfc8ba"></rect>
                  <path d="M110 150 C124 140 132 156 146 146 S170 150 186 142" fill="none" stroke="#1f5fad" strokeWidth="2" strokeLinecap="round"></path>
                  <path d="M34 148 L28 176 L38 170 L44 180 Z" fill="#B07A0E"></path>
                  <path d="M56 148 L62 176 L52 170 L46 180 Z" fill="#B07A0E"></path>
                  <circle cx="45" cy="136" r="22" fill="#E0A526"></circle>
                  <circle cx="45" cy="136" r="15" fill="none" stroke="#B07A0E" strokeWidth="2"></circle>
                  <path d="M38 136 L43 141 L53 130" fill="none" stroke="#101828" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                </g>
              </g>
            </svg>
  )
}
