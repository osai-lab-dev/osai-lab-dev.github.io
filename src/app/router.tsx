import { createBrowserRouter } from "react-router-dom"
import { ROUTES } from "@/shared/config/routes"
import { MiniAppShell } from "@/app/ui/mini-app-shell"
import { AboutPage } from "@/features/about/ui/about-page"
import { HomePage } from "@/features/home/ui/home-page"
import { MediaPage } from "@/features/media/ui/media-page"

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || undefined

export const router = createBrowserRouter(
  [
  {
    path: "/",
    element: <MiniAppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: ROUTES.media.slice(1), element: <MediaPage /> },
      { path: ROUTES.about.slice(1), element: <AboutPage /> },
    ],
  },
  ],
  { basename },
)
