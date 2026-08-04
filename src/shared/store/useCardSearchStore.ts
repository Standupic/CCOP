import { create } from 'zustand';

import { defaultPagination } from '../constants/pagination';
import type { PaginationDto } from '../model';

export interface CardsFilterUI {
    dpan: string;
    tin: string;
    accountNumber: string;
}

export interface CardSearchStore {
    filter: CardsFilterUI;
    searchEnabled: boolean;
    pagination: PaginationDto;
    setSearchEnabled: (value: boolean) => void;
    setFilter: (val: CardsFilterUI) => void;
    resetFilter: () => void;
    setPagination: (value: PaginationDto) => void;
    resetPagination: () => void;
    setPage: (page: number) => void;
    setPageSize: (size: number) => void;
}

export const defaultCardsFilter: CardsFilterUI = {
    dpan: '',
    tin: '',
    accountNumber: '',
};

export const useCardSearchStore = create<CardSearchStore>((set) => ({
    filter: defaultCardsFilter,
    setFilter: (val) => set({ filter: val }),
    resetFilter: () => set({ filter: defaultCardsFilter }),

    searchEnabled: false,
    setSearchEnabled: (val) => set({ searchEnabled: val }),

    pagination: defaultPagination,
    setPagination: (value) => set({ pagination: value }),
    resetPagination: () => set({ pagination: defaultPagination }),
    setPage: (page) => set((state) => ({ pagination: { ...state.pagination, pageNumber: page } })),
    setPageSize: (size) => set((state) => ({ pagination: { ...state.pagination, pageSize: size } })),
}));
