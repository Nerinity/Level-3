import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ARTIFACTS } from '@/data/content'

export const SCREEN_ORDER = [
  'boot',
  'entry-gate',
  'birthday-message',
  'claim-gift',
  'artifact-map',
  'full-design-reading',
  'number-decryption',
  'final-hidden-layer',
  'file-status',
  'required-feedback',
  'ownership-transfer',
  'design-book',
  'wake-up',
  'dream-closed',
] as const

export type Screen = (typeof SCREEN_ORDER)[number]

interface DreamState {
  screen: Screen
  activeArtifact: string | null

  // Persisted progress flags, mirroring PRD section 19.
  hasEnteredDream: boolean
  identityConfirmed: boolean
  birthdayMessageRead: boolean
  giftClaimed: boolean
  activatedArtifacts: string[]
  fullReadingUnlocked: boolean
  feedbackAccepted: boolean
  ownershipSigned: boolean
  signedName: string
  dreamClosed: boolean

  goTo: (screen: Screen) => void
  goNext: () => void
  confirmIdentity: () => void
  markBirthdayRead: () => void
  claimGift: () => void
  openArtifact: (id: string) => void
  closeArtifact: () => void
  activateArtifact: (id: string) => void
  acceptFeedback: () => void
  signOwnership: (name: string) => void
  closeDream: () => void
  reset: () => void
}

const initialProgress = {
  screen: 'boot' as Screen,
  activeArtifact: null as string | null,
  hasEnteredDream: false,
  identityConfirmed: false,
  birthdayMessageRead: false,
  giftClaimed: false,
  activatedArtifacts: [] as string[],
  fullReadingUnlocked: false,
  feedbackAccepted: false,
  ownershipSigned: false,
  signedName: '',
  dreamClosed: false,
}

export const useDreamStore = create<DreamState>()(
  persist(
    (set, get) => ({
      ...initialProgress,

      goTo: (screen) => set({ screen }),

      goNext: () => {
        const { screen } = get()
        const idx = SCREEN_ORDER.indexOf(screen)
        const next = SCREEN_ORDER[Math.min(idx + 1, SCREEN_ORDER.length - 1)]
        set({ screen: next, hasEnteredDream: true })
      },

      confirmIdentity: () => set({ identityConfirmed: true }),

      markBirthdayRead: () => set({ birthdayMessageRead: true }),

      claimGift: () => set({ giftClaimed: true }),

      openArtifact: (id) => set({ activeArtifact: id }),

      closeArtifact: () => set({ activeArtifact: null }),

      activateArtifact: (id) => {
        const current = get().activatedArtifacts
        if (current.includes(id)) return
        const next = [...current, id]
        set({
          activatedArtifacts: next,
          fullReadingUnlocked: next.length >= ARTIFACTS.length,
        })
      },

      acceptFeedback: () => set({ feedbackAccepted: true }),

      signOwnership: (name) => set({ ownershipSigned: true, signedName: name }),

      closeDream: () => set({ dreamClosed: true }),

      reset: () => set({ ...initialProgress }),
    }),
    {
      name: 'level-iii-dream-state',
    },
  ),
)
