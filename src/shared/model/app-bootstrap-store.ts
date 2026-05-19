import { create } from "zustand"
import type { TelegramAppSnapshot } from "@/shared/lib/telegram/types"

export type BootstrapStatus = "idle" | "loading" | "ready" | "error"

interface AppBootstrapState {
  status: BootstrapStatus
  error: string | null
  telegram: TelegramAppSnapshot | null
  setLoading: () => void
  setReady: (telegram: TelegramAppSnapshot) => void
  setError: (message: string) => void
}

export const useAppBootstrapStore = create<AppBootstrapState>((set) => ({
  status: "idle",
  error: null,
  telegram: null,
  setLoading: () => set({ status: "loading", error: null }),
  setReady: (telegram) => set({ status: "ready", error: null, telegram }),
  setError: (message) => set({ status: "error", error: message, telegram: null }),
}))
