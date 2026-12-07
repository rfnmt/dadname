import { cx } from '@/lib/cx'

/** Illustration from the page designs (Main.dc.html). */
export function RealEstateCardArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={cx('absolute inset-0 size-full', className)}>
                  <circle cx="220" cy="70" r="34" fill="#E0A526" fillOpacity="0.35"></circle>
                  <rect x="70" y="60" width="120" height="180" rx="4" fill="#101828"></rect>
                  <rect x="64" y="52" width="132" height="12" rx="3" fill="#1d2939"></rect>
                  <g fill="#F2C35B"><rect x="84" y="78" width="18" height="16" rx="2"></rect><rect x="121" y="78" width="18" height="16" rx="2" fillOpacity="0.35"></rect><rect x="158" y="78" width="18" height="16" rx="2"></rect><rect x="84" y="110" width="18" height="16" rx="2" fillOpacity="0.35"></rect><rect x="121" y="110" width="18" height="16" rx="2"></rect><rect x="158" y="110" width="18" height="16" rx="2" fillOpacity="0.35"></rect><rect x="84" y="142" width="18" height="16" rx="2"></rect><rect x="121" y="142" width="18" height="16" rx="2" fillOpacity="0.35"></rect><rect x="158" y="142" width="18" height="16" rx="2"></rect></g>
                  <rect x="114" y="196" width="32" height="44" rx="3" fill="#F8F5EF"></rect>
                  <rect x="196" y="140" width="64" height="100" rx="4" fill="#475467"></rect>
                  <g fill="#F8F5EF" fillOpacity="0.6"><rect x="208" y="154" width="14" height="12" rx="2"></rect><rect x="234" y="154" width="14" height="12" rx="2"></rect><rect x="208" y="180" width="14" height="12" rx="2"></rect><rect x="234" y="180" width="14" height="12" rx="2"></rect></g>
                  <g><circle cx="58" cy="118" r="16" fill="#F8F5EF" stroke="#101828" strokeWidth="2"></circle><path d="M51 118 L56 123 L66 112" fill="none" stroke="#0e6b47" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path></g>
                  <g><circle cx="230" cy="122" r="16" fill="#F8F5EF" stroke="#101828" strokeWidth="2"></circle><path d="M230 114 V124 M230 129 V130" stroke="#8a4b00" strokeWidth="3" strokeLinecap="round"></path></g>
                  <rect x="0" y="236" width="300" height="4" fill="#101828"></rect>
                </svg>
  )
}
