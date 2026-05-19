import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"

interface AsyncStateProps {
  isLoading: boolean
  isError: boolean
  isEmpty: boolean
  onRetry?: () => void
  children: ReactNode
}

export function AsyncState({
  isLoading,
  isError,
  isEmpty,
  onRetry,
  children,
}: AsyncStateProps) {
  const { t } = useTranslation()

  if (isLoading) {
    return (
      <output className="block py-10 text-center text-sm text-[var(--tg-theme-hint-color)]" aria-live="polite">
        {t("app.loading")}
      </output>
    )
  }

  if (isError) {
    return (
      <div className="rounded-xl bg-[var(--tg-theme-secondary-bg-color)] p-4 text-center" role="alert">
        <p className="text-sm">{t("app.error")}</p>
        {onRetry ? (
          <button
            type="button"
            className="mt-3 rounded-lg bg-[var(--tg-theme-button-color)] px-4 py-2 text-sm text-[var(--tg-theme-button-text-color)]"
            onClick={onRetry}
          >
            {t("app.retry")}
          </button>
        ) : null}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <p className="py-10 text-center text-sm text-[var(--tg-theme-hint-color)]">{t("app.empty")}</p>
    )
  }

  return <>{children}</>
}
