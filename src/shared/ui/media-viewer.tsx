import { useMemo } from "react"
import { resolveMediaSource } from "@/shared/lib/media/resolve-media"
import type { MediaSource } from "@/shared/lib/media/types"

interface MediaViewerProps {
  source: MediaSource
  className?: string
}

export function MediaViewer({ source, className }: MediaViewerProps) {
  const resolved = useMemo(() => resolveMediaSource(source), [source])

  if (resolved.mediaKind === "video") {
    return (
      <video
        className={className ?? "w-full rounded-xl"}
        src={resolved.src}
        controls
        playsInline
        preload="metadata"
        aria-label={resolved.alt}
      />
    )
  }

  return (
    <img
      className={className ?? "w-full rounded-xl object-cover"}
      src={resolved.src}
      alt={resolved.alt}
      loading="lazy"
      decoding="async"
    />
  )
}
