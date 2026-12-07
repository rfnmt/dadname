import { cx } from '@/lib/cx'

/** Illustration from the page designs (Family.dc.html). */
export function FamilyHome({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 220" role="img" aria-label="خانه‌ای مدرن با سه عضو خانواده و یک سند مهرشده" className={cx('block h-auto w-full', className)}>
                <g fill="none" stroke="#E0A526"><circle cx="240" cy="120" r="104" strokeOpacity="0.14"></circle><circle cx="240" cy="120" r="140" strokeOpacity="0.07"></circle></g>
                <path d="M150 210 V104 L240 40 L330 104 V210 Z" fill="#1d2b49" stroke="#E0A526" strokeWidth="3" strokeLinejoin="round"></path>
                <rect x="140" y="206" width="200" height="6" rx="3" fill="#E0A526"></rect>
                <g><circle cx="204" cy="118" r="14" fill="#F2C35B"></circle><rect x="186" y="136" width="36" height="70" rx="16" fill="#F8F5EF"></rect></g>
                <g><circle cx="276" cy="114" r="15" fill="#cbd5e1"></circle><rect x="257" y="133" width="38" height="73" rx="17" fill="#E0A526"></rect></g>
                <g><circle cx="240" cy="154" r="10" fill="#F8F5EF"></circle><rect x="228" y="167" width="24" height="39" rx="11" fill="#cbd5e1"></rect></g>
                <g transform="translate(372 96) rotate(8)"><rect width="96" height="112" rx="10" fill="#F8F5EF"></rect><rect x="44" y="16" width="38" height="6" rx="3" fill="#101828"></rect><rect x="16" y="32" width="66" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="24" y="44" width="58" height="5" rx="2.5" fill="#cfc8ba"></rect><rect x="20" y="56" width="62" height="5" rx="2.5" fill="#cfc8ba"></rect><circle cx="26" cy="88" r="13" fill="#E0A526"></circle><path d="M21 88 L25 92 L32 84" fill="none" stroke="#101828" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path></g>
                <g transform="translate(40 120)"><circle cx="34" cy="40" r="26" fill="none" stroke="#E0A526" strokeWidth="6"></circle><circle cx="62" cy="40" r="26" fill="none" stroke="#F8F5EF" strokeWidth="6" strokeOpacity="0.8"></circle></g>
              </svg>
  )
}
