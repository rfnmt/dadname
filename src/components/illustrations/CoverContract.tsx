/** Decorative panel from the page designs; sits on its own gradient. */
export function CoverContract({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, #e9eef8, #cdd8ee)' }}>
      <svg viewBox="0 0 320 160" aria-hidden="true" className="block h-auto w-full">
                  <path d="M160 28 V128 M116 134 H204 M100 48 H220" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round"></path>
                  <path d="M100 48 L84 90 H116 Z M220 48 L204 90 H236 Z" fill="none" stroke="#101828" strokeWidth="4" strokeLinejoin="round"></path>
                  <path d="M84 90 A16 10 0 0 0 116 90 Z M204 90 A16 10 0 0 0 236 90 Z" fill="#E0A526"></path>
                  <circle cx="160" cy="24" r="7" fill="#E0A526"></circle>
                </svg>
    </div>
  )
}
