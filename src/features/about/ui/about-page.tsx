import { useTranslation } from "react-i18next"
import { MiniAppLayout } from "@/shared/ui/mini-app-layout"

export function AboutPage() {
  const { t } = useTranslation()

  return (
    <MiniAppLayout title={t("sections.about.title")}>
      <p className="text-sm leading-relaxed">{t("about.body")}</p>
    </MiniAppLayout>
  )
}
