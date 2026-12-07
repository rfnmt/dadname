/** Decorative panel from the page designs; sits on its own gradient. */
export function CoverAttorney({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, var(--accent-soft), #f0d79c)' }}>
      <svg viewBox="0 0 320 160" aria-hidden="true" className="block h-auto w-full">
                  <rect x="88" y="30" width="96" height="116" rx="8" fill="#F8F5EF" stroke="var(--primary)" strokeWidth="3"></rect>
                  <rect x="122" y="48" width="48" height="6" rx="3" fill="#101828"></rect><rect x="104" y="64" width="66" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="112" y="76" width="58" height="5" rx="2.5" fill="#cfc8ba"></rect>
                  <path d="M104 118 C116 108 124 124 138 114 S156 118 168 110" fill="none" stroke="#1f5fad" strokeWidth="2.5" strokeLinecap="round"></path>
                  <circle cx="214" cy="80" r="34" fill="#F8F5EF" stroke="#101828" strokeWidth="4"></circle><path d="M238 104 L258 124" stroke="#101828" strokeWidth="7" strokeLinecap="round"></path><path d="M204 80 L211 87 L225 72" fill="none" stroke="#0e6b47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
    </div>
  )
}
