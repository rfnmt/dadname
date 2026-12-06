import {
  ArrowLeft,
  Briefcase,
  Check,
  CircleHelp,
  Clock,
  FileText,
  House,
  Info,
  Scale,
  TriangleAlert,
  Users,
  type LucideProps,
} from 'lucide-react'

// The design system's icon set. "forward" points left: the reading direction in RTL.
const ICONS = {
  check: Check,
  alert: TriangleAlert,
  info: Info,
  help: CircleHelp,
  scale: Scale,
  forward: ArrowLeft,
  clock: Clock,
  home: House,
  users: Users,
  file: FileText,
  briefcase: Briefcase,
}

export type IconName = keyof typeof ICONS

export function Icon({ name, size = 20, ...rest }: { name: IconName } & LucideProps) {
  const Svg = ICONS[name]
  return <Svg size={size} strokeWidth={1.75} aria-hidden="true" className="shrink-0" {...rest} />
}
