import { create } from 'zustand';

interface OperationDetailsStore {
    isInfoMasked: boolean;
    setIsInfoMasked: (val: boolean) => void;
    toggleIsInfoMasked: () => void;
}

export const useOperationDetailsStore = create<OperationDetailsStore>((set) => ({
    isInfoMasked: true,
    setIsInfoMasked: (val) => set({ isInfoMasked: val }),
    toggleIsInfoMasked: () => set((state) => ({ isInfoMasked: !state.isInfoMasked })),
}));
