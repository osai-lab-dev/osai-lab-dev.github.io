import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"

interface MiniAppLayoutProps {
  title: string
  children: ReactNode
}

export function MiniAppLayout({ title, children }: MiniAppLayoutProps) {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex min-h-full w-full max-w-lg flex-col px-4 pb-8 pt-4">
      <header className="mb-4">
        <p className="text-xs uppercase tracking-wide text-[var(--tg-theme-hint-color)]">
          {t("app.title")}
        </p>
        <h1 className="text-xl font-semibold">{title}</h1>
      </header>
      <main className="flex flex-1 flex-col gap-4">{children}</main>
    </div>
  )
}
