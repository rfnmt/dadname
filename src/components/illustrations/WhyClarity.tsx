/** Decorative panel from the page designs; sits on its own gradient. */
export function WhyClarity({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ background: 'linear-gradient(160deg, #e3f4ec, #c9e8d8)' }}>
      <svg viewBox="0 0 320 170" aria-hidden="true" className="block h-auto w-full">
                  <rect x="70" y="26" width="180" height="128" rx="12" fill="#F8F5EF" stroke="var(--primary)" strokeWidth="3"></rect>
                  <g><rect x="88" y="46" width="22" height="22" rx="6" fill="#0e6b47"></rect><path d="M93 57 L98 62 L106 52" fill="none" stroke="#F8F5EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><rect x="120" y="52" width="110" height="8" rx="4" fill="#101828" fillOpacity="0.8"></rect></g>
                  <g><rect x="88" y="80" width="22" height="22" rx="6" fill="#0e6b47"></rect><path d="M93 91 L98 96 L106 86" fill="none" stroke="#F8F5EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><rect x="120" y="86" width="90" height="8" rx="4" fill="#101828" fillOpacity="0.8"></rect></g>
                  <g><rect x="88" y="114" width="22" height="22" rx="6" fill="#E0A526"></rect><path d="M99 119 V127 M99 131 V132" stroke="#101828" strokeWidth="3" strokeLinecap="round"></path><rect x="120" y="120" width="100" height="8" rx="4" fill="#cfc8ba"></rect></g>
                </svg>
    </div>
  )
}
