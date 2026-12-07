/** Sealed envelope with a tick and a speech bubble. Hero art from Order.dc.html. */
export function OrderEnvelope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" aria-hidden="true" className={className}>
      <g transform="rotate(-6 150 110)">
        <rect x="50" y="54" width="200" height="128" rx="12" fill="#F8F5EF" />
        <path d="M50 66 L150 132 L250 66" fill="none" stroke="#cfc8ba" strokeWidth="4" strokeLinejoin="round" />
        <path d="M50 182 L124 120 M250 182 L176 120" stroke="#e6dfd0" strokeWidth="3" />
        <path d="M136 152 L130 178 L140 172 L146 182 Z" fill="#B07A0E" />
        <path d="M164 152 L170 178 L160 172 L154 182 Z" fill="#B07A0E" />
        <circle cx="150" cy="134" r="24" fill="#E0A526" />
        <circle cx="150" cy="134" r="16" fill="none" stroke="#B07A0E" strokeWidth="2" />
        <path d="M143 134 L148 139 L158 128" fill="none" stroke="#101828" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g>
        <rect x="214" y="10" width="76" height="40" rx="14" fill="#E0A526" />
        <path d="M232 50 L228 62 L244 50 Z" fill="#E0A526" />
        <circle cx="236" cy="30" r="4" fill="#101828" />
        <circle cx="252" cy="30" r="4" fill="#101828" />
        <circle cx="268" cy="30" r="4" fill="#101828" />
      </g>
    </svg>
  )
}
