/** Decorative panel from the page designs; sits on its own gradient. */
export function CoverMortgage({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, var(--primary), #263b66)' }}>
      <svg viewBox="0 0 320 160" aria-hidden="true" className="block h-auto w-full">
                  <rect x="110" y="26" width="100" height="122" rx="8" fill="#F8F5EF"></rect>
                  <rect x="150" y="44" width="44" height="6" rx="3" fill="#101828"></rect><rect x="126" y="60" width="68" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="134" y="72" width="60" height="5" rx="2.5" fill="#cfc8ba"></rect>
                  <path d="M96 96 C130 82 190 82 224 96" fill="none" stroke="#E0A526" strokeWidth="5" strokeDasharray="10 6" strokeLinecap="round"></path>
                  <rect x="146" y="98" width="28" height="24" rx="4" fill="#E0A526"></rect><path d="M152 98 V90 A8 8 0 0 1 168 90 V98" fill="none" stroke="#E0A526" strokeWidth="4"></path><circle cx="160" cy="110" r="3" fill="#101828"></circle>
                </svg>
    </div>
  )
}
