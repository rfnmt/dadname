import Link from 'next/link'

import { GuideCover } from '@/components/illustrations'
import { Badge } from '@/components/ui/Badge'
import { formatFaDate } from '@/lib/date'
import { serviceIcon } from '@/lib/serviceIcon'
import { toFa } from '@/lib/toFa'
import type { Guide } from '@/payload-types'

/** Guide card from Main.dc.html: cover, service badge, title, excerpt, review date and reading time. */
export function GuideCard({ guide: g }: { guide: Guide }) {
  const service = typeof g.service === 'object' ? g.service : null
  const meta = [g.reviewedAt && `بازبینی وکیل: ${formatFaDate(g.reviewedAt)}`, g.readingMinutes && `${toFa(g.readingMinutes)} دقیقه مطالعه`]
  return (
    <Link href={`/guides/${g.slug}`} className="lift focus-ring flex flex-col overflow-hidden rounded-xl border border-line bg-bg text-ink no-underline">
      <GuideCover style={g.coverStyle} image={g.coverImage} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        {service && (
          <Badge tone={service.icon === 'home' ? 'accent' : 'neutral'} icon={serviceIcon(service.icon)} className="self-start">
            {service.title}
          </Badge>
        )}
        <span className="text-h3">{g.title}</span>
        <span className="text-body text-ink-muted">{g.excerpt}</span>
        <span className="mt-auto text-caption text-ink-muted">{meta.filter(Boolean).join(' · ')}</span>
      </div>
    </Link>
  )
}
