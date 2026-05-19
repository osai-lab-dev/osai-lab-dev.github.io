interface TelegramWebApp {
  ready: () => void
  expand: () => void
  close: () => void
  platform: string
  colorScheme: "light" | "dark"
  themeParams: Record<string, string | undefined>
  initDataUnsafe: {
    user?: {
      language_code?: string
    }
  }
  BackButton: {
    show: () => void
    hide: () => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
  }
  MainButton: {
    setText: (text: string) => void
    show: () => void
    hide: () => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
  }
}

interface TelegramNamespace {
  WebApp: TelegramWebApp
}

interface Window {
  Telegram?: TelegramNamespace
}
