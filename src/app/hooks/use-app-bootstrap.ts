import { useEffect } from "react"
import i18n from "i18next"
import { resolveLocale } from "@/shared/lib/locale/resolve-locale"
import { initI18n } from "@/shared/lib/i18n/init-i18n"
import { applyTelegramTheme, readTelegramApp } from "@/shared/lib/telegram/read-telegram-app"
import { useAppBootstrapStore } from "@/shared/model/app-bootstrap-store"
import { useLocaleStore } from "@/shared/model/locale-store"

export function useAppBootstrap(): void {
  const setLoading = useAppBootstrapStore((state) => state.setLoading)
  const setReady = useAppBootstrapStore((state) => state.setReady)
  const setError = useAppBootstrapStore((state) => state.setError)
  const setLocale = useLocaleStore((state) => state.setLocale)

  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      setLoading()

      try {
        const telegram = readTelegramApp()
        applyTelegramTheme(telegram.theme)

        const locale = resolveLocale({
          searchParams: new URLSearchParams(window.location.search),
          telegramLanguageCode: telegram.languageCode,
          browserLanguage: navigator.language,
        })

        await initI18n(locale)
        if (cancelled) return

        setLocale(locale)
        setReady(telegram)
      } catch (error) {
        if (cancelled) return
        const message = error instanceof Error ? error.message : "Bootstrap failed"
        setError(message)
      }
    }

    void bootstrap()

    return () => {
      cancelled = true
    }
  }, [setError, setLoading, setLocale, setReady])

  const locale = useLocaleStore((state) => state.locale)

  useEffect(() => {
    if (!i18n.isInitialized) return
    void i18n.changeLanguage(locale)
  }, [locale])
}
