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
    reset: () => void;
}

const defautlOperationFilter: OperationsFilterUI = {
    accountNumber: '',
    arn: '',
    authorizationCode: '',
    pan: '',
    rrn: '',
    date: '',
};

export const useOperationsSearchStore = create<OperationsSearchFilterStore>((set) => ({
    filter: defautlOperationFilter,
    searchEnabled: false,
    pagination: { pageNumber: 1, pageSize: 10 },
    setSearchEnabled: (val) => {
        set({ searchEnabled: val });
    },
    setFilterField: (fieldName, value) => {
        set((state) => ({ filter: { ...state.filter, [fieldName]: value } }));
    },
    setFilter: (filterValue) => set({ filter: filterValue }),
    reset: () => set({ filter: defautlOperationFilter }),
}));
