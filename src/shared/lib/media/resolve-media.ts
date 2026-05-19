import type { MediaSource, ResolvedMedia } from "@/shared/lib/media/types"

const LOCAL_MEDIA_PREFIX = "/media/"

function assertHttpUrl(url: string): void {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    throw new Error(`Invalid media URL: ${url}`)
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported media URL protocol: ${parsed.protocol}`)
  }
}

function normalizeLocalPath(path: string): string {
  const trimmed = path.trim()
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed
  }

  const withoutLeadingSlash = trimmed.replace(/^\/+/, "")
  const relative = withoutLeadingSlash.startsWith("media/")
    ? withoutLeadingSlash
    : `media/${withoutLeadingSlash}`

  return `${LOCAL_MEDIA_PREFIX}${relative.replace(/^media\//, "")}`
}

export function resolveMediaSource(source: MediaSource): ResolvedMedia {
  if (source.kind === "remote") {
    assertHttpUrl(source.url)
    return {
      src: source.url,
      mediaKind: source.mediaKind,
      alt: source.alt ?? "",
    }
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, "")
  const localPath = normalizeLocalPath(source.path)
  const src = `${base}${localPath}`.replace(/\/{2,}/g, "/")

  return {
    src,
    mediaKind: source.mediaKind,
    alt: source.alt ?? "",
  }
}
