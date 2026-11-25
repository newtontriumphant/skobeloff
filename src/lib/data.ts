import raw from '../../content.json'

export const copy = raw

export type Kind = 'hardware' | 'web' | 'cli' | 'app'

export const SPEC_KEYS = ['status', 'role', 'scale', 'runs on', 'shipped'] as const
export type SpecKey = (typeof SPEC_KEYS)[number]

export const specLabel = (k: SpecKey) => copy.specKeys[k]
export const kindLabel = (k: Kind) => copy.projectKinds[k]

export type Project = {
  slug: string
  name: string
  tagline: string
  year: string
  kind: Kind
  repo: string
  video?: string
  program?: string
  award?: string
  hero: string
  body?: string[]
  specs?: Record<SpecKey, string>
  stack?: string[]
  flagship?: boolean
  embed?: { id: string; start: number; end?: number; title: string }
}

export const projects = copy.projects as Project[]

export const metaLine = (p: Project, ...lead: string[]) => {
  const parts = [...lead, p.award, p.program].filter((x): x is string => !!x)
  if (!parts.some((x) => x.includes(p.year))) parts.push(p.year)
  return parts.join(' / ')
}
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)
export const flagships = projects.filter((p) => p.flagship)
export const tools = projects.filter((p) => p.kind === 'cli')
export const others = projects.filter((p) => !p.flagship && p.kind !== 'cli')

export type Event = {
  brand: string
  name: string
  dates: string
  venue: string
  city: string
  role: string
  detail: string
  stats: { v: string; k: string }[]
  href: string
  logo?: string
}
export const events = copy.events.list as Event[]
export const reviewStats = copy.events.reviewStats as { value: string; label: string; note?: string }[]

