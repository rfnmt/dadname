/** Decorative panel from the page designs; sits on its own gradient. */
export function WhyLawyer({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, var(--primary), #22355f)' }}>
      <svg viewBox="0 0 320 170" aria-hidden="true" className="block h-auto w-full">
                  <rect x="96" y="28" width="128" height="150" rx="10" fill="#F8F5EF" transform="rotate(-5 160 100)"></rect>
                  <g transform="rotate(-5 160 100)"><rect x="150" y="48" width="58" height="7" rx="3.5" fill="#101828"></rect><rect x="118" y="66" width="90" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="130" y="78" width="78" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="122" y="90" width="86" height="5" rx="2.5" fill="#cfc8ba"></rect><path d="M150 132 C162 122 170 138 182 128 S198 132 210 124" fill="none" stroke="#1f5fad" strokeWidth="2" strokeLinecap="round"></path></g>
                  <circle cx="118" cy="128" r="22" fill="#E0A526"></circle><circle cx="118" cy="128" r="15" fill="none" stroke="#B07A0E" strokeWidth="2"></circle><path d="M111 128 L116 133 L126 122" fill="none" stroke="#101828" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
    </div>
  )
}
