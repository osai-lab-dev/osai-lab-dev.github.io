import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import type { SectionDefinition } from "@/shared/config/routes"

interface SectionCardProps {
  section: SectionDefinition
}

export function SectionCard({ section }: SectionCardProps) {
  const { t } = useTranslation()

  return (
    <Link
      to={section.path}
      className="block rounded-2xl bg-[var(--tg-theme-secondary-bg-color)] p-4 transition-opacity hover:opacity-90"
    >
      <h2 className="text-base font-semibold">{t(section.titleKey)}</h2>
      <p className="mt-1 text-sm text-[var(--tg-theme-hint-color)]">{t(section.descriptionKey)}</p>
    </Link>
  )
}
