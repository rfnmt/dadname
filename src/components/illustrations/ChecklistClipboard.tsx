/** Clipboard with ticked, flagged and open items, and a pencil. Hero art from Checklist.dc.html. */
export function ChecklistClipboard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 220" aria-hidden="true" className={className}>
      <rect x="80" y="26" width="150" height="186" rx="14" fill="#F8F5EF" transform="rotate(-4 155 119)" />
      <g transform="rotate(-4 155 119)">
        <rect x="125" y="14" width="60" height="24" rx="8" fill="#E0A526" />
        <g>
          <rect x="190" y="60" width="20" height="20" rx="5" fill="#0e6b47" />
          <path d="M194 70 L198 74 L206 65" fill="none" stroke="#F8F5EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="100" y="66" width="80" height="8" rx="4" fill="#101828" fillOpacity="0.8" />
        </g>
        <g>
          <rect x="190" y="96" width="20" height="20" rx="5" fill="#0e6b47" />
          <path d="M194 106 L198 110 L206 101" fill="none" stroke="#F8F5EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="102" width="68" height="8" rx="4" fill="#101828" fillOpacity="0.8" />
        </g>
        <g>
          <rect x="190" y="132" width="20" height="20" rx="5" fill="#E0A526" />
          <path d="M200 136 V144 M200 147 V148" stroke="#101828" strokeWidth="3" strokeLinecap="round" />
          <rect x="104" y="138" width="76" height="8" rx="4" fill="#cfc8ba" />
        </g>
        <g>
          <rect x="190" y="168" width="20" height="20" rx="5" fill="none" stroke="#8c8579" strokeWidth="2" />
          <rect x="120" y="174" width="60" height="8" rx="4" fill="#cfc8ba" />
        </g>
      </g>
      <g transform="rotate(35 70 150)">
        <rect x="56" y="80" width="16" height="110" rx="3" fill="#E0A526" />
        <path d="M56 190 L64 208 L72 190 Z" fill="#F8F5EF" />
        <rect x="56" y="80" width="16" height="12" rx="3" fill="#B07A0E" />
      </g>
    </svg>
  )
}
