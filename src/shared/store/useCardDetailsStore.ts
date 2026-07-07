import { create } from 'zustand';

interface CardDetailsStore {
    isInfoMasked: boolean;
    setIsInfoMasked: (val: boolean) => void;
    toggleIsInfoMasked: () => void;
}

export const useCardDetailsStore = create<CardDetailsStore>((set) => ({
    isInfoMasked: true,
    setIsInfoMasked: (val) => set({ isInfoMasked: val }),
    toggleIsInfoMasked: () => set((state) => ({ isInfoMasked: !state.isInfoMasked })),
}));
