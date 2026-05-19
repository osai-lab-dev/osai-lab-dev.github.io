import type { MediaSource } from "@/shared/lib/media/types"

export interface MediaDemoItem {
  id: string
  labelKey: string
  source: MediaSource
}

export const DEMO_MEDIA_ITEMS: MediaDemoItem[] = [
  {
    id: "local-photo",
    labelKey: "media.localPhoto",
    source: {
      kind: "local",
      path: "placeholder.svg",
      mediaKind: "image",
      alt: "Local placeholder",
    },
  },
  {
    id: "local-video",
    labelKey: "media.localVideo",
    source: {
      kind: "local",
      path: "sample.mp4",
      mediaKind: "video",
      alt: "Local sample video",
    },
  },
  {
    id: "remote-photo",
    labelKey: "media.remotePhoto",
    source: {
      kind: "remote",
      url: "https://picsum.photos/seed/osai-lab/800/450",
      mediaKind: "image",
      alt: "Remote sample photo",
    },
  },
  {
    id: "remote-video",
    labelKey: "media.remoteVideo",
    source: {
      kind: "remote",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaKind: "video",
      alt: "Remote sample video",
    },
  },
]
