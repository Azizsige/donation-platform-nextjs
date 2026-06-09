import { create } from 'zustand'

type DonationStep = 'select-campaign' | 'fill-form' | 'payment' | 'success'

interface Campaign {
  id: string
  title: string
  target: number
  collected: number
}

interface DonationStore {
  selectedCampaign: Campaign | null
  amount: number
  customAmount: string
  donorName: string
  donorEmail: string
  step: DonationStep
  isLoading: boolean
  setSelectedCampaign: (campaign: Campaign | null) => void
  setAmount: (amount: number) => void
  setCustomAmount: (value: string) => void
  setDonor: (name: string, email: string) => void
  setStep: (step: DonationStep) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}

const initialState = {
  selectedCampaign: null,
  amount: 0,
  customAmount: '',
  donorName: '',
  donorEmail: '',
  step: 'select-campaign' as DonationStep,
  isLoading: false,
}

export const useDonationStore = create<DonationStore>()((set) => ({
  ...initialState,
  setSelectedCampaign: (campaign: Campaign | null) => set({ selectedCampaign: campaign }),
  setAmount: (amount: number) => set({ amount }),
  setCustomAmount: (value: string) => set({ customAmount: value }),
  setDonor: (name: string, email: string) => set({ donorName: name, donorEmail: email }),
  setStep: (step: DonationStep) => set({ step }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  reset: () => set(initialState),
}))
