import { create } from 'zustand';

import { defaultPagination } from '../constants/pagination';
import type { PaginationDto, SortingDto } from '../model';

export interface CardDetailsOperationsStore {
    period: string;
    setPeriod: (val: string) => void;

    pagination: PaginationDto;
    setPagination: (value: PaginationDto) => void;
    resetPagination: () => void;
    setPage: (page: number) => void;
    setPageSize: (size: number) => void;

    sorting?: SortingDto[];

    searchEnabled: boolean;
    setSearchEnabled: (value: boolean) => void;
}

export const useCardDetailsOperationsStore = create<CardDetailsOperationsStore>((set) => ({
    period: '',
    setPeriod: (val) => set({ period: val }),

    pagination: defaultPagination,
    setPagination: (value: PaginationDto) => set({ pagination: value }),
    resetPagination: () => set({ pagination: defaultPagination }),
    setPage: (page: number) => set((state) => ({ pagination: { ...state.pagination, pageNumber: page } })),
    setPageSize: (size: number) => set((state) => ({ pagination: { ...state.pagination, pageSize: size } })),

    searchEnabled: false,
    setSearchEnabled: (val) => {
        set({ searchEnabled: val });
    },
}));
