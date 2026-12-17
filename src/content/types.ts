/* Shared shapes for all content files.
   You normally never need to edit this file — edit the content files instead. */

/** How well I know a skill. Shown as a small coloured tag on the site. */
export type SkillStatus = 'use' | 'studying' | 'assisted'

export interface Skill {
  name: string
  status: SkillStatus
  /** One honest sentence of context. */
  note: string
}

export interface SkillCategory {
  id: string
  label: string
  description: string
  skills: Skill[]
}

export interface ProjectStory {
  problem: string | null
  approach: string | null
  technologies: string | null
  /** Leave as null until you write them — the site shows a tidy "to be written" note. */
  challenges: string[] | null
  learned: string[] | null
}

export interface Screenshot {
  /** File in /public/projects/..., e.g. "projects/insurance-form.png". null = placeholder frame. */
  src: string | null
  caption: string
}

export interface ProjectDetailSection {
  id: string
  title: string
  body: string[]
  /** Optional bullet points shown after the paragraphs. */
  list?: string[]
  /** Optional figure shown at the end of the section, e.g. a diagram. */
  image?: { src: string; caption: string }
}

export interface Project {
  slug: string
  title: string
  /** Short label shown above the title. */
  kind: string
  /** "Completed", "Academic", ... */
  status: string
  summary: string
  tech: string[]
  /** What I personally did. */
  myRole: string[] | null
  githubUrl: string | null
  liveUrl: string | null
  /** true = don't show any code-link button for this project. */
  hideCodeLink?: boolean
  featured?: boolean
  /** Extra detailed sections (overview, backend, frontend...) for the project page. */
  details?: ProjectDetailSection[]
  /** Steps shown in the "model workflow" diagram. */
  workflow?: { title: string; text: string }[]
  hasArchitectureDiagram?: boolean
  screenshots: Screenshot[]
  story: ProjectStory
  /** Honest notes, e.g. about AI-assisted parts. */
  disclosure?: string
}
