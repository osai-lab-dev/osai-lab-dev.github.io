import { useTranslation } from "react-i18next"
import { DEMO_MEDIA_ITEMS } from "@/features/media/model/demo-media"
import { MiniAppLayout } from "@/shared/ui/mini-app-layout"
import { MediaViewer } from "@/shared/ui/media-viewer"

export function MediaPage() {
  const { t } = useTranslation()

  return (
    <MiniAppLayout title={t("sections.media.title")}>
      <ul className="flex flex-col gap-6">
        {DEMO_MEDIA_ITEMS.map((item) => (
          <li key={item.id} className="flex flex-col gap-2">
            <h2 className="text-sm font-medium">{t(item.labelKey)}</h2>
            <MediaViewer source={item.source} />
          </li>
        ))}
      </ul>
    </MiniAppLayout>
  )
}
