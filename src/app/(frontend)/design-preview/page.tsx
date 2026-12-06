import type { Metadata } from 'next'

import logoFaWhite from '../../../../brand/logo/dadname-logo-fa-white.svg'
import logoFa from '../../../../brand/logo/dadname-logo-fa.svg'
import { DarkBand, GlassCard, SiteFooter, SiteHeader } from '@/components/site'
import { Badge, Button, Notice, PackageCard, ServiceCard, Steps, TextField } from '@/components/ui'

// Internal component sheet for comparing with the design system previews.
export const metadata: Metadata = {
  title: 'پیش‌نمایش طراحی',
  robots: { index: false, follow: false },
}

const navLinks = [
  { label: 'خدمات حقوقی ملک', href: '#', current: true },
  { label: 'چک‌لیست رایگان', href: '#' },
  { label: 'راهنماها', href: '#' },
  { label: 'پرسش‌های رایج', href: '#' },
]

function Sheet() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button icon="forward">ثبت سفارش</Button>
        <Button variant="secondary">دیدن گزارش نمونه</Button>
        <Button variant="ghost">انصراف</Button>
        <Button size="sm">کوچک</Button>
        <Button size="lg" icon="forward">
          بزرگ
        </Button>
        <Button disabled>غیرفعال</Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Badge tone="success">ریسک پایین</Badge>
        <Badge tone="warning">ریسک متوسط</Badge>
        <Badge tone="danger">ریسک بالا</Badge>
        <Badge tone="neutral">احراز نشده</Badge>
        <Badge tone="accent">پیشنهاد ما</Badge>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <TextField label="نام و نام خانوادگی" name="name" required hint="همان نامی که روی قرارداد می‌آید." />
        <TextField label="شماره موبایل" name="phone" inputDir="ltr" placeholder="0912 000 0000" error="شماره موبایل را وارد کنید." />
        <TextField label="توضیحات" name="note" multiline className="md:col-span-2" />
      </div>
      <div className="flex flex-col gap-4">
        <Notice tone="info" title="آخرین بازبینی توسط وکیل">۱۴ آذر ۱۴۰۵</Notice>
        <Notice tone="legal" title="حدود گزارش">
          این گزارش بر اساس مدارک ارائه‌شده تهیه می‌شود و جای استعلام رسمی را نمی‌گیرد.
        </Notice>
        <Notice tone="warning">پیش از پرداخت بیعانه، اصل سند را ببینید.</Notice>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ServiceCard icon="home" title="ملک" description="بررسی سند، قرارداد و استعلام‌ها پیش از خرید یا اجاره." href="#" />
        <ServiceCard icon="file" title="قرارداد" status="soon" description="تنظیم و بازبینی قراردادها، با توضیح هر بند به زبان ساده." />
        <ServiceCard icon="users" title="خانواده" status="soon" description="مهریه، طلاق توافقی، حضانت و انحصار وراثت." />
        <ServiceCard icon="briefcase" title="کسب‌وکار" status="soon" description="ثبت شرکت و قراردادهای کاری." />
      </div>
      <div className="grid gap-6 pt-3 md:grid-cols-3">
        <PackageCard name="بررسی سریع" summary="برای تصمیم اولیه." price={2.5} turnaround="24 ساعت" features={['بررسی سند', 'استعلام اولیه', 'خلاصه ریسک‌ها']} href="#" />
        <PackageCard name="گزارش کامل" summary="پیش از بیعانه." price="7.5" turnaround="48 تا 72 ساعت" featured features={['همه موارد بررسی سریع', 'بررسی قرارداد', 'گزارش امضاشده وکیل', 'یک جلسه مشاوره']} href="#" />
        <PackageCard name="همراهی تا سند" price={15} turnaround="تا انتقال سند" features={['گزارش کامل', 'حضور در دفترخانه', 'پیگیری تا انتقال']} href="#" />
      </div>
      <Steps
        steps={[
          { title: 'ثبت سفارش', text: 'مدارک و مشخصات ملک را بفرستید.' },
          { title: 'بررسی وکیل', text: 'وکیل مدارک و استعلام‌ها را بررسی می‌کند.' },
          { title: 'دریافت گزارش', text: 'گزارش امضاشده را دریافت می‌کنید.' },
          { title: 'قدم بعدی', text: 'می‌دانید چه چیزی روشن است و چه باید کرد.' },
        ]}
      />
    </div>
  )
}

export default function DesignPreviewPage() {
  return (
    <>
      <SiteHeader logoSrc={logoFa.src} links={navLinks} ctaLabel="شروع کنید" ctaHref="#" />
      <DarkBand>
        <div className="flex flex-col gap-5">
          <h1 className="m-0 text-display">
            پیش از هر امضا، بدانید دقیقاً <span className="text-accent">چه چیزی</span> را امضا می‌کنید
          </h1>
          <p className="m-0 max-w-measure text-body-lg text-ink-muted">نوار تیره، بافت نقطه‌ای و درخشش زعفرانی.</p>
          <div className="flex flex-wrap gap-4">
            <GlassCard float="alt">
              <span className="text-caption text-ink-muted">اصالت سند مالکیت</span>
              <Badge tone="success" className="self-start">تأیید شد</Badge>
            </GlassCard>
            <GlassCard float="slow">
              <span className="text-caption text-ink-muted">رهن ثبت‌شده بر ملک</span>
              <Badge tone="warning" className="self-start">نیاز به بررسی</Badge>
            </GlassCard>
            <GlassCard href="#">
              <span className="text-body-lg font-bold">بررسی اجاره</span>
              <span className="text-small text-ink-muted">کارت شیشه‌ای پیوندی</span>
            </GlassCard>
          </div>
        </div>
      </DarkBand>
      <section className="mx-auto flex max-w-container flex-col gap-7 px-4 py-8 md:px-6">
        <h2 className="m-0 text-h2">روشن</h2>
        <Sheet />
      </section>
      <section data-theme="dark" className="bg-bg px-4 py-8 text-ink md:px-6">
        <div className="mx-auto flex max-w-container flex-col gap-7">
          <h2 className="m-0 text-h2">تیره</h2>
          <Sheet />
        </div>
      </section>
      <div className="px-4 py-8 md:px-6">
        <DarkBand variant="inset" glow="start">
          <h2 className="m-0 text-h2">نوار تیره داخلی</h2>
        </DarkBand>
      </div>
      <SiteFooter
        logoSrc={logoFaWhite.src}
        about="دادنامه خدمات حقوقی را با وکیل دارای پروانه، قیمت مشخص و زبان ساده ارائه می‌دهد."
        columns={[
          {
            title: 'خدمات',
            links: [
              { label: 'خدمات حقوقی ملک', href: '#' },
              { label: 'خانواده', href: '#', soon: true },
              { label: 'قرارداد', href: '#', soon: true },
              { label: 'کسب‌وکار', href: '#', soon: true },
            ],
          },
          {
            title: 'دادنامه',
            links: [
              { label: 'درباره ما', href: '#' },
              { label: 'راهنماها', href: '#' },
              { label: 'چک‌لیست رایگان پیش از بیعانه', href: '#' },
              { label: 'پرسش‌های رایج', href: '#' },
            ],
          },
        ]}
        contact={{ title: 'تماس', email: '[support email]', telegram: '[@telegram]', hours: 'پاسخ‌گویی شنبه تا چهارشنبه، ۹ تا ۱۷' }}
        copyright="© ۱۴۰۵ دادنامه. همه حقوق محفوظ است."
        legalLinks={[
          { label: 'حریم خصوصی', href: '#' },
          { label: 'شرایط استفاده', href: '#' },
          { label: 'حدود مسئولیت گزارش‌ها', href: '#' },
        ]}
      />
    </>
  )
}
