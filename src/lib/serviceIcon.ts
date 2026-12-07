import type { IconName } from '@/components/ui/Icon'

/** The CMS stores lucide-style names; the design system's Icon calls the document icon "file". */
export const serviceIcon = (icon?: string | null): IconName =>
  icon === 'file-text' ? 'file' : icon === 'home' || icon === 'users' || icon === 'briefcase' ? icon : 'scale'
