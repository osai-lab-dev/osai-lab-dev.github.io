import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import { DEFAULT_LOCALE, type SupportedLocale } from "@/shared/config/locale"
import { resources } from "@/shared/lib/i18n/resources"

export async function initI18n(locale: SupportedLocale): Promise<typeof i18n> {
  if (i18n.isInitialized) {
    await i18n.changeLanguage(locale)
    return i18n
  }

  await i18n.use(initReactI18next).init({
    resources,
    lng: locale,
    fallbackLng: DEFAULT_LOCALE,
    interpolation: { escapeValue: false },
  })

  return i18n
}
