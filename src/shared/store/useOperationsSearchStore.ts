import { create } from 'zustand';

import { defaultPagination } from '../constants/pagination';
import type { OperationFilterDto, PaginationDto, SortingDto } from '../model';
import { SortDirectionEnum } from '../model';

export interface OperationsFilterUI extends Omit<OperationFilterDto, 'from' | 'to' | 'cardId'> {
    period?: string;
}

export interface OperationsSearchFilterStore {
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
    setSorting: (sortBy: string, sortDirection?: SortDirectionEnum) => void;
    resetSorting: () => void;
}

const defautlOperationFilter: OperationsFilterUI = {
    accountNumber: '',
    arn: '',
    authorizationCode: '',
    dpan: '',
    rrn: '',
    period: '',
};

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

    sorting: undefined,
    setSorting: (sortBy, sortDirection = SortDirectionEnum.ASC) =>
        set((state) => ({
            sorting: [{ sortBy, sortDirection }],
            pagination: { ...state.pagination, pageNumber: 1 },
        })),
    resetSorting: () => set({ sorting: undefined }),
}));
