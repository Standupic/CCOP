import { create } from 'zustand';

interface CardSearchStore {
    cardNum: string;
    setCardNum: (val: string) => void;
}

export const useCardSearchStore = create<CardSearchStore>((set) => ({
    cardNum: '',
    setCardNum: (val) => set({ cardNum: val }),
}));
