import { create } from 'zustand';

import { defaultPagination } from '../constants/pagination';
import type { LimitFilterDto, PaginationDto, SortingDto } from '../model';
import { SortDirectionEnum } from '../model';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface LimitsFilterUI
    extends Pick<LimitFilterDto, 'statuses' | 'sourcesInfo' | 'operationSelectionCodes' | 'periodTypes' | 'levels'> {}

export interface CardDetailsLimitsStore {
    filter: LimitsFilterUI;
    searchEnabled: boolean;
    pagination: PaginationDto;
    sorting?: SortingDto[];
    setSearchEnabled: (value: boolean) => void;
    setFilterField: (fieldName: keyof LimitsFilterUI, value: string) => void;
    setFilter: (filterValue: LimitsFilterUI) => void;
    resetFilter: () => void;
    setPagination: (value: PaginationDto) => void;
    resetPagination: () => void;
    setPage: (page: number) => void;
    setPageSize: (size: number) => void;
    setSorting: (sortBy: string, sortDirection?: SortDirectionEnum) => void;
    resetSorting: () => void;
}

const defautlLimitsFilter: LimitsFilterUI = {};

export const useCardDetailsLimitsStore = create<CardDetailsLimitsStore>((set) => ({
    searchEnabled: true,
    setSearchEnabled: (val) => {
        set({ searchEnabled: val });
    },

    filter: defautlLimitsFilter,
    setFilterField: (fieldName, value) => {
        set((state) => ({ filter: { ...state.filter, [fieldName]: value } }));
    },
    setFilter: (filterValue) => set({ filter: filterValue }),
    resetFilter: () => set({ filter: defautlLimitsFilter }),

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
