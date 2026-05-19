import {
  DEFAULT_LOCALE,
  LOCALE_QUERY_KEYS,
  normalizeLocale,
  type SupportedLocale,
} from "@/shared/config/locale"

interface ResolveLocaleInput {
  searchParams: URLSearchParams
  telegramLanguageCode?: string | null
  browserLanguage?: string | null
}

export function resolveLocale(input: ResolveLocaleInput): SupportedLocale {
  for (const key of LOCALE_QUERY_KEYS) {
    const fromQuery = input.searchParams.get(key)
    if (fromQuery) return normalizeLocale(fromQuery)
  }

  if (input.telegramLanguageCode) {
    return normalizeLocale(input.telegramLanguageCode)
  }

  if (input.browserLanguage) {
    return normalizeLocale(input.browserLanguage)
  }

  return DEFAULT_LOCALE
}
