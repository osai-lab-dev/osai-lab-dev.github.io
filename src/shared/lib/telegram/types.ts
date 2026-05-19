export interface TelegramThemeSnapshot {
  bgColor: string
  textColor: string
  hintColor: string
  linkColor: string
  buttonColor: string
  buttonTextColor: string
  secondaryBgColor: string
}

export interface TelegramAppSnapshot {
  isAvailable: boolean
  platform: string
  colorScheme: "light" | "dark"
  languageCode: string | null
  theme: TelegramThemeSnapshot
}
