# OSAI Lab — сайт (заготовка)

React + TypeScript + Vite, деплой на **GitHub Pages**. Разделы оформлены как экраны **Telegram Mini App** (WebApp SDK, тема, кнопка «Назад»).

## Быстрый старт

```bash
npm ci
npm run dev
```

Сборка:

```bash
npm run build
npm run preview
```

## Локаль при открытии

Локаль берётся в таком порядке:

1. query-параметры: `?lang=en`, `?locale=en`, `?lng=en`
2. `language_code` пользователя из Telegram WebApp
3. язык браузера
4. по умолчанию — `ru`

Примеры:

- `https://osai-lab-dev.github.io/?lang=en`
- `https://osai-lab-dev.github.io/media?locale=ru`

## Медиа

| Тип | Как указать | Где лежит |
|-----|-------------|-----------|
| Локальный | `{ kind: "local", path: "file.jpg" }` | `public/media/` |
| По URL | `{ kind: "remote", url: "https://..." }` | вне репозитория |

Хелпер: `resolveMediaSource()` в `src/shared/lib/media/resolve-media.ts`, UI — `MediaViewer`.

## Разделы (mini-app экраны)

| Путь | Раздел |
|------|--------|
| `/` | Главная (хаб) |
| `/media` | Демо медиа |
| `/about` | О проекте |

Новый раздел: запись в `SECTIONS` (`src/shared/config/routes.ts`) + route в `src/app/router.tsx` + страница в `src/features/<name>/`.

## GitHub Pages

1. Settings → Pages → Source: **GitHub Actions**
2. Пуш в `main` запускает `.github/workflows/deploy.yml`

Для **project pages** (не `*.github.io`) задайте `VITE_BASE_PATH=/имя-репозитория/` в workflow и `.env`.

## Структура

```
src/
  app/           # bootstrap, router, providers
  features/      # разделы сайта
  shared/        # config, i18n, media, telegram, ui
public/media/    # локальные медиа-файлы
```
