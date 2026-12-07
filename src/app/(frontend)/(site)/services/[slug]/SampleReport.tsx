import { Badge } from '@/components/ui/Badge'

// A fixed excerpt of the demo report (Docs/ sample, DEMO-1405-001), shown as an illustration of the product.
export function SampleReport() {
  const rows = [
    ['شاهد', 'تصویر سند به رهن پیشین اشاره دارد؛ سند فک رهن ارائه نشده است.'],
    ['پیامد احتمالی', 'انتقال رسمی بدون فک رهن با مانع جدی روبه‌رو می‌شود.'],
    ['اقدام لازم', 'پیش از هر پرداخت، استعلام رسمی رهن و بازداشت.'],
  ]
  return (
    <article aria-label="بخشی از گزارش نمونه" className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-caption text-ink-muted">گزارش کارشناسی حقوقی ملک · نمونه نمایشی</span>
        <Badge tone="danger">R-01 · شدت زیاد</Badge>
      </div>
      <h3 className="m-0 text-h3">احتمال باقی بودن رهن ثبت‌شده بر ملک</h3>
      <dl className="m-0 grid gap-4 sm:grid-cols-3">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1">
            <dt className="text-caption font-semibold text-ink-muted">{k}</dt>
            <dd className="m-0 text-small">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="m-0 rounded-md bg-warning-soft px-4 py-3 text-body">
        <strong>نتیجه کلی:</strong> تعویق تصمیم تا تکمیل بررسی‌ها. تا تکمیل استعلام‌ها، هیچ پرداخت یا تعهد قطعی توصیه نمی‌شود.
      </p>
    </article>
  )
}
