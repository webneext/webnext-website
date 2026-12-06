/**
 * Founder profiles.
 *
 * These are placeholders. Replace each entry with the founder's real details.
 * Every field except `slot` is optional-by-design: the UI shows a neutral
 * "to be added" state for anything missing and never invents a name or credential.
 *
 * Photo: place a professional portrait in /public/founders/ (WebP or JPEG, about
 * 1200 × 1500, 4:5) and set `photo`.
 */

export interface FounderPhoto {
  src: string
  alt: string
  width: number
  height: number
}

export interface Founder {
  /** Stable id used for keys and anchors. */
  slot: 'founder-1' | 'founder-2' | 'founder-3'
  name: string | null
  role: string | null
  responsibilities: string[]
  bio: string | null
  skills: string[]
  photo: FounderPhoto | null
  linkedin: string | null
  github: string | null
}

export const founders: Founder[] = [
  { slot: 'founder-1', name: null, role: null, responsibilities: [], bio: null, skills: [], photo: null, linkedin: null, github: null },
  { slot: 'founder-2', name: null, role: null, responsibilities: [], bio: null, skills: [], photo: null, linkedin: null, github: null },
  { slot: 'founder-3', name: null, role: null, responsibilities: [], bio: null, skills: [], photo: null, linkedin: null, github: null },
]

export const founderLabel = (f: Founder, index: number): string => f.name ?? `Founder ${index + 1}`
