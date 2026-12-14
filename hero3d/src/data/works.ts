// Works gallery data: 4 panels that scroll sideways after the résumé.
// Each item links to its project page on allendior.com (or an external site).
// Pure data — Works.tsx only renders it.

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'en', WorksLang> = {
  en: {
    title: 'Projects',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Open project',
    detailPlaceholder: '',
    phImageLabel: '',
    phButtonLabel: '',
    countLabel: (n) => `${n} projects`,
    sections: [
      {
        id: 'agents',
        no: '01',
        title: 'AI Agents',
        tagline: 'Agents that fail safely',
        items: [
          { name: 'Dior HQ', meta: 'Agent platform for messy, repetitive work', link: '/projects/dior-hq/' },
          { name: 'Argo', meta: 'Signed-job control plane for Android', link: '/projects/argo/' },
          { name: 'Weekly Grocery Automation', meta: 'Instacart cart + Telegram alerts', link: '/projects/grocery-automation/' },
        ],
        footer: 'Python · Claude API · typed requests · bounded authority',
      },
      {
        id: 'android',
        no: '02',
        title: 'Local-first',
        tagline: 'Private by design',
        items: [
          { name: 'Almanac', meta: 'Daily-portrait time capsule', link: '/projects/almanac/' },
          { name: 'Apex', meta: 'Private health-log bridge', link: '/projects/apex/' },
          { name: 'Map of Exploration', meta: 'Offline place memory', link: '/projects/map-of-exploration/' },
          { name: 'KOReader Library Bridge', meta: 'Owned-ebook pipeline', link: '/projects/koreader-library-bridge/' },
        ],
        footer: 'Android · Room · CameraX · no network by default',
      },
      {
        id: 'web',
        no: '03',
        title: 'Web',
        tagline: 'Heritage · Local',
        items: [
          { name: 'Dhanana Village', meta: 'Trilingual village website', link: '/projects/dhanana/' },
          { name: 'Ghost Barbers', meta: 'Local barber shop site', link: '/projects/ghost-barbers/' },
          { name: 'This Site', meta: 'Hugo + a 3D homepage', link: '/projects/this-site/' },
        ],
      },
      {
        id: 'community',
        no: '04',
        title: 'Community',
        tagline: 'Kelowna, BC',
        items: [
          { name: 'Beaver Computing', meta: 'Tech help for Kelowna', link: '/projects/beaver-computing/' },
          { name: 'Writing', meta: 'Notes from the build', link: '/writing/' },
          { name: 'Now', meta: 'What I’m working on', link: '/now/' },
        ],
      },
    ],
  },
}

// Section covers: Allen's own photos from the site gallery.
export const SECTION_COVERS: Record<string, string> = {
  agents: '/gallery/humanoid-robot-road.jpg',
  android: '/gallery/retro-desk-corner.jpg',
  web: '/gallery/lions-gate-bridge.jpg',
  community: '/gallery/golden-hour-lakeside.jpg',
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
