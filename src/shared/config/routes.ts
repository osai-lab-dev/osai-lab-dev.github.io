export const ROUTES = {
  home: "/",
  media: "/media",
  about: "/about",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

export interface SectionDefinition {
  id: string
  path: AppRoute
  titleKey: string
  descriptionKey: string
}

export const SECTIONS: SectionDefinition[] = [
  {
    id: "home",
    path: ROUTES.home,
    titleKey: "sections.home.title",
    descriptionKey: "sections.home.description",
  },
  {
    id: "media",
    path: ROUTES.media,
    titleKey: "sections.media.title",
    descriptionKey: "sections.media.description",
  },
  {
    id: "about",
    path: ROUTES.about,
    titleKey: "sections.about.title",
    descriptionKey: "sections.about.description",
  },
]
