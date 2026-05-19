import WebApp from "@twa-dev/sdk"
import type { TelegramAppSnapshot, TelegramThemeSnapshot } from "@/shared/lib/telegram/types"

const FALLBACK_THEME: TelegramThemeSnapshot = {
  bgColor: "#ffffff",
  textColor: "#0f172a",
  hintColor: "#64748b",
  linkColor: "#2563eb",
  buttonColor: "#2563eb",
  buttonTextColor: "#ffffff",
  secondaryBgColor: "#f1f5f9",
}

function readTheme(): TelegramThemeSnapshot {
  const params = WebApp.themeParams

  return {
    bgColor: params.bg_color ?? FALLBACK_THEME.bgColor,
    textColor: params.text_color ?? FALLBACK_THEME.textColor,
    hintColor: params.hint_color ?? FALLBACK_THEME.hintColor,
    linkColor: params.link_color ?? FALLBACK_THEME.linkColor,
    buttonColor: params.button_color ?? FALLBACK_THEME.buttonColor,
    buttonTextColor: params.button_text_color ?? FALLBACK_THEME.buttonTextColor,
    secondaryBgColor: params.secondary_bg_color ?? FALLBACK_THEME.secondaryBgColor,
  }
}

export function readTelegramApp(): TelegramAppSnapshot {
  const isAvailable = typeof window !== "undefined" && Boolean(window.Telegram?.WebApp)

  if (!isAvailable) {
    return {
      isAvailable: false,
      platform: "unknown",
      colorScheme: "light",
      languageCode: null,
      theme: FALLBACK_THEME,
    }
  }

  WebApp.ready()
  WebApp.expand()

  return {
    isAvailable: true,
    platform: WebApp.platform,
    colorScheme: WebApp.colorScheme === "dark" ? "dark" : "light",
    languageCode: WebApp.initDataUnsafe.user?.language_code ?? null,
    theme: readTheme(),
  }
}

export function applyTelegramTheme(theme: TelegramThemeSnapshot): void {
  const root = document.documentElement
  root.style.setProperty("--tg-theme-bg-color", theme.bgColor)
  root.style.setProperty("--tg-theme-text-color", theme.textColor)
  root.style.setProperty("--tg-theme-hint-color", theme.hintColor)
  root.style.setProperty("--tg-theme-link-color", theme.linkColor)
  root.style.setProperty("--tg-theme-button-color", theme.buttonColor)
  root.style.setProperty("--tg-theme-button-text-color", theme.buttonTextColor)
  root.style.setProperty("--tg-theme-secondary-bg-color", theme.secondaryBgColor)
}
