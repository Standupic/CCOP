import { create } from 'zustand';

import type { LimitDetailDto } from '../model';

export type AddLimitFormDto = Pick<
    LimitDetailDto,
    | 'sum'
    | 'count'
    | 'currency'
    | 'periodType'
    | 'periodLen'
    | 'operationSelectionCode'
    | 'operationSelection'
    | 'limitTypeCode'
    | 'limitPriorityInType'
    | 'reverseType'
    | 'comment'
    | 'cardId'
> & {
    level?: string[];
};

export interface AddLimitStore {
    filter?: AddLimitFormDto;
    setFilter: (filterValue: AddLimitFormDto) => void;
    resetFilter: () => void;
}

export const useAddLimitStore = create<AddLimitStore>((set) => ({
    setFilter: (filterValue) => set({ filter: filterValue }),
    resetFilter: () => set({ filter: undefined }),
}));
