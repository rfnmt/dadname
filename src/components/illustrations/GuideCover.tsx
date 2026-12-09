import Image from 'next/image'

import type { Media } from '@/payload-types'

import { CoverAttorney } from './CoverAttorney'
import { CoverContract } from './CoverContract'
import { CoverMortgage } from './CoverMortgage'

export type CoverStyle = 'mortgage' | 'attorney' | 'contract' | 'generic'

// shortcut: "generic" reuses the contract cover; give it its own art when the designs add one.
const COVERS = { mortgage: CoverMortgage, attorney: CoverAttorney, contract: CoverContract, generic: CoverContract }

/** An uploaded cover image wins; otherwise the illustration picked in `style`. */
export function GuideCover({ style, image, className }: { style?: CoverStyle | null; image?: number | Media | null; className?: string }) {
  if (typeof image === 'object' && image?.url) {
    // Decorative like the illustrations: the guide title sits right next to it.
    return (
      <Image
        src={image.url}
        alt=""
        width={image.width ?? 1280}
        height={image.height ?? 640}
        sizes="(min-width: 900px) 400px, 100vw"
        className={`block aspect-2/1 h-auto w-full object-cover ${className ?? ''}`}
      />
    )
  }
  const Cover = COVERS[style ?? 'generic']
  return <Cover className={className} />
}
