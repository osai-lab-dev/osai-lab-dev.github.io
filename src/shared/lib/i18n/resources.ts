import type { SupportedLocale } from "@/shared/config/locale"

export const resources = {
  ru: {
    translation: {
      app: {
        title: "OSAI Lab",
        loading: "Загрузка…",
        error: "Что-то пошло не так",
        retry: "Повторить",
        empty: "Пока пусто",
        back: "Назад",
      },
      sections: {
        home: {
          title: "Coming soon. . .",
          description: "Точка входа в мини-приложение",
        },
        media: {
          title: "Медиа",
          description: "Локальные файлы и внешние URL",
        },
        about: {
          title: "О проекте",
          description: "Информация и контакты",
        },
      },
      home: {
        hint: "Разделы работают как отдельные mini-app экраны внутри Telegram WebApp.",
        openWithLocale: "Открыть с локалью (пример): ?lang=en",
      },
      media: {
        localPhoto: "Фото из public/media",
        localVideo: "Видео из public/media",
        remotePhoto: "Фото по URL",
        remoteVideo: "Видео по URL",
      },
      about: {
        body: "Заготовка под GitHub Pages с поддержкой Telegram WebApp и i18n.",
      },
    },
  },
  en: {
    translation: {
      app: {
        title: "OSAI Lab",
        loading: "Loading…",
        error: "Something went wrong",
        retry: "Retry",
        empty: "Nothing here yet",
        back: "Back",
      },
      sections: {
        home: {
          title: "Home",
          description: "Mini-app entry point",
        },
        media: {
          title: "Media",
          description: "Local files and remote URLs",
        },
        about: {
          title: "About",
          description: "Info and contacts",
        },
      },
      home: {
        hint: "Sections behave like separate mini-app screens inside Telegram WebApp.",
        openWithLocale: "Open with locale (example): ?lang=ru",
      },
      media: {
        localPhoto: "Photo from public/media",
        localVideo: "Video from public/media",
        remotePhoto: "Photo from URL",
        remoteVideo: "Video from URL",
      },
      about: {
        body: "Scaffold for GitHub Pages with Telegram WebApp and i18n support.",
      },
    },
  },
} satisfies Record<SupportedLocale, { translation: Record<string, unknown> }>
