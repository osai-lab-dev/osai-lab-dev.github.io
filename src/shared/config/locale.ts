export const SUPPORTED_LOCALES = ["ru", "en"] as const

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: SupportedLocale = "ru"

export const LOCALE_QUERY_KEYS = ["lang", "locale", "lng"] as const

export function isSupportedLocale(value: string | null | undefined): value is SupportedLocale {
  if (!value) return false
  return (SUPPORTED_LOCALES as readonly string[]).includes(value.toLowerCase())
}

export function normalizeLocale(value: string): SupportedLocale {
  const lower = value.toLowerCase().split("-")[0]
  return isSupportedLocale(lower) ? lower : DEFAULT_LOCALE
}
