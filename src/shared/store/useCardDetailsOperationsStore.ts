import { create } from 'zustand';

import { defaultPagination } from '../constants/pagination';
import type { PaginationDto, SortingDto } from '../model';
import { SortDirectionEnum } from '../model';

export interface CardDetailsOperationsStore {
    period: string;
    setPeriod: (val: string) => void;

    pagination: PaginationDto;
    setPagination: (value: PaginationDto) => void;
    resetPagination: () => void;
    setPage: (page: number) => void;
    setPageSize: (size: number) => void;

    sorting?: SortingDto[];
    setSorting: (sortBy: string, sortDirection?: SortDirectionEnum) => void;
    resetSorting: () => void;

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

    sorting: undefined,
    setSorting: (sortBy, sortDirection = SortDirectionEnum.ASC) =>
        set((state) => ({
            sorting: [{ sortBy, sortDirection }],
            pagination: { ...state.pagination, pageNumber: 1 },
        })),
    resetSorting: () => set({ sorting: undefined }),

    searchEnabled: false,
    setSearchEnabled: (val) => {
        set({ searchEnabled: val });
    },
}));
