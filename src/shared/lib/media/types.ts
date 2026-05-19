export type MediaKind = "image" | "video"

export interface LocalMediaSource {
  kind: "local"
  path: string
  mediaKind: MediaKind
  alt?: string
}

export interface RemoteMediaSource {
  kind: "remote"
  url: string
  mediaKind: MediaKind
  alt?: string
}

export type MediaSource = LocalMediaSource | RemoteMediaSource

export interface ResolvedMedia {
  src: string
  mediaKind: MediaKind
  alt: string
}
