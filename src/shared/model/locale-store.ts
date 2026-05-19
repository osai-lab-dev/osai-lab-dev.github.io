import { create } from "zustand"
import type { SupportedLocale } from "@/shared/config/locale"

interface LocaleState {
  locale: SupportedLocale
  setLocale: (locale: SupportedLocale) => void
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: "ru",
  setLocale: (locale) => set({ locale }),
}))
