import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import { create } from 'zustand';

interface ErmoStore {
    ermoProps?: ErmoFederatedMenuHandlerProps;
    setProps: (ermoProps: ErmoFederatedMenuHandlerProps) => void;
    getTaskEnabled: boolean;
    setGetTaskEnabled: (val: boolean) => void;
}

export const useErmoStore = create<ErmoStore>((set) => ({
    setProps: (val) => set({ ermoProps: val }),
    getTaskEnabled: true,
    setGetTaskEnabled: (val) => {
        set({ getTaskEnabled: val });
    },
}));
