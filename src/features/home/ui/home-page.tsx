import { useTranslation } from "react-i18next"
import { SECTIONS } from "@/shared/config/routes"
import { MiniAppLayout } from "@/shared/ui/mini-app-layout"
import { SectionCard } from "@/shared/ui/section-card"
import { useLocaleStore } from "@/shared/model/locale-store"

export function HomePage() {
  const { t } = useTranslation()
  const locale = useLocaleStore((state) => state.locale)

  return (
    <MiniAppLayout title={t("sections.home.title")}>
      <p className="text-sm text-[var(--tg-theme-hint-color)]">{t("home.hint")}</p>
      <p className="rounded-xl bg-[var(--tg-theme-secondary-bg-color)] p-3 text-xs text-[var(--tg-theme-hint-color)]">
        {t("home.openWithLocale")} — текущая: <strong>{locale}</strong>
      </p>
      <nav className="flex flex-col gap-3" aria-label="Sections">
        {SECTIONS.filter((section) => section.id !== "home").map((section) => (
          <SectionCard key={section.id} section={section} />
        ))}
      </nav>
    </MiniAppLayout>
  )
}
