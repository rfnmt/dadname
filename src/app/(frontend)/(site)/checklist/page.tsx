import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ChecklistClipboard } from '@/components/illustrations'
import { DarkBand } from '@/components/site/DarkBand'
import { Section } from '@/components/site/Section'
import { Badge } from '@/components/ui/Badge'
import { getCms } from '@/lib/payload'
import { pageMeta } from '@/lib/seo'
import type { Package } from '@/payload-types'

import { ChecklistTool } from './ChecklistTool'

export async function generateMetadata(): Promise<Metadata> {
  const { intro } = await (await getCms()).findGlobal({ slug: 'checklist', overrideAccess: false, depth: 0 })
  return pageMeta({ title: 'چک‌لیست رایگان پیش از بیعانه — دادنامه', description: intro.text, path: '/checklist' })
}

const pkg = (p: number | Package | null | undefined) => (p && typeof p === 'object' ? { id: p.id, name: p.name } : null)

export default async function ChecklistPage() {
  const cms = await getCms()
  const { intro, questions, result } = await cms.findGlobal({ slug: 'checklist', overrideAccess: false, depth: 1 })
  if (!questions?.length) notFound()
  const { quickPackage, fullPackage, ...copy } = result

  return (
    <>
      <DarkBand>
        <div className="grid items-center gap-6 md:grid-cols-3">
          <div className="flex max-w-measure flex-col gap-3 md:col-span-2">
            <Badge tone="accent" icon="check" className="self-start">
              {intro.badge}
            </Badge>
            <h1 className="m-0 text-h1 md:text-display">
              {intro.heading} <span className="text-accent">{intro.headingAccent}</span>
            </h1>
            <p className="m-0 text-body-lg text-ink-muted">{intro.text}</p>
          </div>
          <ChecklistClipboard className="block h-auto w-full" />
        </div>
      </DarkBand>

      {/* Pulls the tool up over the dark band, as in the design. */}
      <Section className="-mt-7 pt-0 md:pt-0">
        <ChecklistTool questions={questions} copy={copy} quick={pkg(quickPackage)} full={pkg(fullPackage)} />
      </Section>
    </>
  )
}
