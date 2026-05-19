import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import WebApp from "@twa-dev/sdk"
import { ROUTES } from "@/shared/config/routes"
import { useAppBootstrapStore } from "@/shared/model/app-bootstrap-store"

export function useTelegramBackButton(isRootSection: boolean): void {
  const navigate = useNavigate()
  const telegram = useAppBootstrapStore((state) => state.telegram)

  useEffect(() => {
    if (!telegram?.isAvailable) return

    const handleBack = () => {
      if (isRootSection) {
        WebApp.close()
        return
      }
      navigate(ROUTES.home)
    }

    if (isRootSection) {
      WebApp.BackButton.hide()
    } else {
      WebApp.BackButton.show()
    }

    WebApp.BackButton.onClick(handleBack)
    return () => {
      WebApp.BackButton.offClick(handleBack)
    }
  }, [isRootSection, navigate, telegram?.isAvailable])
}
