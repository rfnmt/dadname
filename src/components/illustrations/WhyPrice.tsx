/** Decorative panel from the page designs; sits on its own gradient. */
export function WhyPrice({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, var(--accent-soft), #f0d79c)' }}>
      <svg viewBox="0 0 320 170" aria-hidden="true" className="block h-auto w-full">
                  <circle cx="128" cy="88" r="56" fill="#F8F5EF" stroke="var(--primary)" strokeWidth="4"></circle>
                  <circle cx="128" cy="88" r="4" fill="#101828"></circle>
                  <path d="M128 88 V54 M128 88 L152 100" stroke="#101828" strokeWidth="4" strokeLinecap="round"></path>
                  <g fill="#101828"><rect x="126" y="38" width="4" height="8" rx="2"></rect><rect x="126" y="130" width="4" height="8" rx="2"></rect><rect x="78" y="86" width="8" height="4" rx="2"></rect><rect x="170" y="86" width="8" height="4" rx="2"></rect></g>
                  <g transform="rotate(12 226 96)"><path d="M196 70 H252 L268 96 L252 122 H196 Z" fill="#101828"></path><circle cx="206" cy="96" r="6" fill="#f0d79c"></circle><text x="244" y="102" textAnchor="middle" fontFamily="Vazirmatn, Tahoma, sans-serif" fontWeight="800" fontSize="16" fill="#F2C35B">ثابت</text></g>
                </svg>
    </div>
  )
}
