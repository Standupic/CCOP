import { create } from 'zustand';

import type { OperationFilterDto, PaginationDto, SortingDto } from '../model';

export interface OperationsFilterUI extends Omit<OperationFilterDto, 'from' | 'to' | 'cardId'> {
    date?: string;
}

// pan?: string;
// accountNumber?: string;
// rrn?: string;
// arn?: string;
// authorizationCode?: string;
// from: string;
// to: string;

interface OperationsSearchFilterStore {
    filter: OperationsFilterUI;
    searchEnabled: boolean;
    pagination: PaginationDto;
    sorting?: SortingDto[];
    setSearchEnabled: (value: boolean) => void;
    setFilterField: (fieldName: keyof OperationsFilterUI, value: string) => void;
    setFilter: (filterValue: OperationsFilterUI) => void;
    resetFilter: () => void;
    setPagination: (value: PaginationDto) => void;
    resetPagination: () => void;
    setPage: (page: number) => void;
    setPageSize: (size: number) => void;
}

const defautlOperationFilter: OperationsFilterUI = {
    accountNumber: '',
    arn: '',
    authorizationCode: '',
    pan: '',
    rrn: '',
    date: '',
};

const defaultPagination: PaginationDto = { pageNumber: 1, pageSize: 10 };

export const useOperationsSearchStore = create<OperationsSearchFilterStore>((set) => ({
    searchEnabled: false,
    setSearchEnabled: (val) => {
        set({ searchEnabled: val });
    },

    filter: defautlOperationFilter,
    setFilterField: (fieldName, value) => {
        set((state) => ({ filter: { ...state.filter, [fieldName]: value } }));
    },
    setFilter: (filterValue) => set({ filter: filterValue }),
    resetFilter: () => set({ filter: defautlOperationFilter }),

    pagination: defaultPagination,
    setPagination: (value: PaginationDto) => set({ pagination: value }),
    resetPagination: () => set({ pagination: defaultPagination }),
    setPage: (page: number) => set((state) => ({ pagination: { ...state.pagination, pageNumber: page } })),
    setPageSize: (size: number) => set((state) => ({ pagination: { ...state.pagination, pageSize: size } })),
}));
