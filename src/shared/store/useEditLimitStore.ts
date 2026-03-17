import { create } from 'zustand';

import type { LimitDetailDto } from '../model';

export type EditLimitFormDto = Pick<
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
    | 'clientId'
    | 'productInstanceId'
    | 'groupCode'
    | 'holderId'
    | 'representativeId'
    | 'status'
    | 'limitId'
>;

export interface EditLimitStore {
    filter?: EditLimitFormDto;
    setFilter: (filterValue: EditLimitFormDto) => void;
    resetFilter: () => void;
}

export const useEditLimitStore = create<EditLimitStore>((set) => ({
    setFilter: (filterValue) => set({ filter: filterValue }),
    resetFilter: () => set({ filter: undefined }),
}));
