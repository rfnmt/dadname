import { CoverAttorney } from './CoverAttorney'
import { CoverContract } from './CoverContract'
import { CoverMortgage } from './CoverMortgage'

export type CoverStyle = 'mortgage' | 'attorney' | 'contract' | 'generic'

// shortcut: "generic" reuses the contract cover; give it its own art when the designs add one.
const COVERS = { mortgage: CoverMortgage, attorney: CoverAttorney, contract: CoverContract, generic: CoverContract }

export function GuideCover({ style, className }: { style?: CoverStyle | null; className?: string }) {
  const Cover = COVERS[style ?? 'generic']
  return <Cover className={className} />
}
