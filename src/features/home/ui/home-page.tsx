import { useTranslation } from "react-i18next"
import { MiniAppLayout } from "@/shared/ui/mini-app-layout"

export function HomePage() {
  const { t } = useTranslation()

  return (
    <MiniAppLayout title={t("sections.home.title")}>
      <section className="heart-stage" aria-label="Pulsing heart">
        <span className="heart-radiation heart-radiation-1" aria-hidden />
        <span className="heart-radiation heart-radiation-2" aria-hidden />
        <span className="heart-radiation heart-radiation-3" aria-hidden />
        <div className="heart-core">
          <span className="heart-icon" aria-hidden>
            ❤
          </span>
        </div>
      </section>
    </MiniAppLayout>
  )
}
