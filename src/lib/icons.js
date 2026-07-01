import * as LucideIcons from 'lucide-react'

export function getLucideIcon(name) {
  const icons = LucideIcons
  return icons[name] ?? LucideIcons.Box
}
