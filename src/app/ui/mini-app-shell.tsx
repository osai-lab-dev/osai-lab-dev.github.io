import { Outlet, useLocation } from "react-router-dom"
import { useAppBootstrap } from "@/app/hooks/use-app-bootstrap"
import { AsyncState } from "@/shared/ui/async-state"
import { useAppBootstrapStore } from "@/shared/model/app-bootstrap-store"
import { ROUTES } from "@/shared/config/routes"
import { useTelegramBackButton } from "@/shared/hooks/use-telegram-back-button"

export function MiniAppShell() {
  useAppBootstrap()

  const status = useAppBootstrapStore((state) => state.status)
  const location = useLocation()
  const isRootSection = location.pathname === ROUTES.home

  useTelegramBackButton(isRootSection)

  return (
    <AsyncState
      isLoading={status === "idle" || status === "loading"}
      isError={status === "error"}
      isEmpty={false}
      onRetry={() => window.location.reload()}
    >
      <Outlet />
    </AsyncState>
  )
}
